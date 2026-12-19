"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Category, Price, PriceItem } from "@/data/pricing";
import type { AdminPackage, BookingRequest, QuoteRequest } from "@/lib/content-store";
import type { GalleryItem } from "@/data/gallery";
import AdminShell, { type AdminSection } from "@/components/admin/AdminShell";

type Summary = {
  packages: number;
  galleryItems: number;
  quoteRequests: number;
  newRequests: number;
  bookings: number;
  newBookings: number;
};

type GalleryDraft = {
  id: number | null;
  title: string;
  beforeFile: File | null;
  afterFile: File | null;
};

type PriceField = "min" | "max" | "unit" | "from";

const emptySummary: Summary = {
  packages: 0,
  galleryItems: 0,
  quoteRequests: 0,
  newRequests: 0,
  bookings: 0,
  newBookings: 0,
};

const emptyGalleryDraft: GalleryDraft = { id: null, title: "", beforeFile: null, afterFile: null };

async function prepareGalleryUpload(file: File) {
  if (file.size <= 1.5 * 1024 * 1024) return file;

  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;

  const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    return file;
  }
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", 0.78),
  );
  if (!blob || blob.size >= file.size) return file;
  return new File([blob], file.name.replace(/\.[^.]+$/, ".webp"), { type: "image/webp" });
}
const statusLabels: Record<QuoteRequest["status"], string> = {
  new: "New",
  in_progress: "In progress",
  quoted: "Quoted",
  booked: "Booked",
  closed: "Closed",
};
const bookingStatusLabels: Record<BookingRequest["status"], string> = {
  new: "New",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
};
const emailStatusLabels: Record<BookingRequest["email_status"], string> = {
  pending: "Pending",
  sent: "Sent",
  failed: "Failed",
};

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
const response = await fetch(url, init);
const text = await response.text();
let result: ({ error?: string } & T) | Record<string, never> = {};
try {
  result = text ? JSON.parse(text) : {};
} catch {
  if (!response.ok) {
    throw new Error(`Upload request failed (${response.status}${response.statusText ? ` ${response.statusText}` : ""}).${text ? ` ${text.slice(0, 160)}` : ""}`);
  }
}
if (!response.ok) {
  const apiError = "error" in result && typeof result.error === "string" ? result.error : "";
  throw new Error(apiError || `The request could not be completed (${response.status}).`);
}
return result as T;
}

function newCategory(): Category {
  return {
    slug: "",
    icon: "✨",
    title: "",
    short: "",
    summary: "",
    type: "fixed",
    items: [{ name: "", price: { min: 0 } }],
  };
}

function PackageItems({
  items,
  onChange,
  onRemove,
  onAdd,
}: {
  items: PriceItem[];
  onChange: (index: number, item: PriceItem) => void;
  onRemove: (index: number) => void;
  onAdd: () => void;
}) {
  function changePrice(index: number, field: PriceField, value: string | boolean) {
    const item = items[index];
    const price: Price = { ...item.price, quote: false };
    if (item.price.quote) price.min = 0;
    if (field === "min" || field === "max") price[field] = value === "" ? undefined : Number(value);
    if (field === "unit") price.unit = String(value);
    if (field === "from") price.from = Boolean(value);
    onChange(index, { ...item, price });
  }

  function setQuote(index: number, checked: boolean) {
    onChange(index, { ...items[index], price: checked ? { quote: true } : { min: 0 } });
  }

  return (
    <div className="admin-items">
      {items.map((item, index) => (
        <div className="admin-item-editor" key={index}>
          <div className="admin-item-title">
            <label>
              Item name
              <input value={item.name} maxLength={160} onChange={(event) => onChange(index, { ...item, name: event.target.value })} required />
            </label>
            <button type="button" className="admin-icon-button admin-danger" aria-label={`Remove ${item.name || "item"}`} onClick={() => onRemove(index)}>×</button>
          </div>
          <label className="admin-check">
            <input type="checkbox" checked={Boolean(item.price.quote)} onChange={(event) => setQuote(index, event.target.checked)} />
            Price provided on request
          </label>
          {!item.price.quote && (
            <div className="admin-price-fields">
              <label>
                Starting price
                <input type="number" min="0" step="0.01" value={item.price.min ?? ""} onChange={(event) => changePrice(index, "min", event.target.value)} required />
              </label>
              <label>
                Maximum (optional)
                <input type="number" min={item.price.min ?? 0} step="0.01" value={item.price.max ?? ""} onChange={(event) => changePrice(index, "max", event.target.value)} />
              </label>
              <label>
                Price unit (optional)
                <input value={item.price.unit ?? ""} maxLength={80} onChange={(event) => changePrice(index, "unit", event.target.value)} placeholder="per room" />
              </label>
              <label className="admin-check admin-from-check">
                <input type="checkbox" checked={Boolean(item.price.from)} onChange={(event) => changePrice(index, "from", event.target.checked)} />
                Show “From”
              </label>
            </div>
          )}
        </div>
      ))}
      <button type="button" className="admin-secondary-button" onClick={onAdd}>＋ Add price item</button>
    </div>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const [section, setSection] = useState<AdminSection>("overview");
  const [summary, setSummary] = useState(emptySummary);
  const [packages, setPackages] = useState<AdminPackage[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [notice, setNotice] = useState("");
  const [working, setWorking] = useState(false);
  const [editing, setEditing] = useState<{ id: number | null; category: Category } | null>(null);
  const [packageImageFile, setPackageImageFile] = useState<File | null>(null);
  const [packageImagePreview, setPackageImagePreview] = useState("");
  const [galleryDraft, setGalleryDraft] = useState<GalleryDraft>(emptyGalleryDraft);
  const [galleryReset, setGalleryReset] = useState(0);
  const [accountEmail, setAccountEmail] = useState("");
  const [accountEmailDraft, setAccountEmailDraft] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (!packageImageFile) {
      setPackageImagePreview("");
      return;
    }
    const preview = URL.createObjectURL(packageImageFile);
    setPackageImagePreview(preview);
    return () => URL.revokeObjectURL(preview);
  }, [packageImageFile]);

  const loadData = useCallback(async () => {
    setPageError("");
    try {
      const [summaryResult, packageResult, galleryResult, quoteResult, bookingResult, accountResult] = await Promise.all([
        requestJson<Summary>("/api/admin/summary"),
        requestJson<{ packages: AdminPackage[] }>("/api/admin/packages"),
        requestJson<{ items: GalleryItem[] }>("/api/admin/gallery"),
        requestJson<{ requests: QuoteRequest[] }>("/api/admin/quotes"),
        requestJson<{ bookings: BookingRequest[] }>("/api/admin/bookings"),
        requestJson<{ account: { email: string } }>("/api/admin/account"),
      ]);
      setSummary(summaryResult);
      setPackages(packageResult.packages);
      setGallery(galleryResult.items);
      setQuotes(quoteResult.requests);
      setBookings(bookingResult.bookings);
      setAccountEmail(accountResult.account.email);
      setAccountEmailDraft(accountResult.account.email);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not load admin data.";
      setPageError(message);
      if (message.includes("Sign in")) router.replace("/admin/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => { void loadData(); }, [loadData]);

  const currentTitle = useMemo(() => ({
    overview: "Overview",
    packages: "Pricing packages",
    gallery: "Before & after",
    quotes: "Quote requests",
    bookings: "Booking requests",
    account: "Admin account",
  })[section], [section]);

  async function logout() {
    try {
      await requestJson("/api/admin/session", { method: "DELETE" });
      router.replace("/admin/login");
      router.refresh();
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Could not sign out.");
    }
  }

  async function saveAccount(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (newPassword && newPassword !== confirmPassword) {
      setPageError("New password and confirmation do not match.");
      return;
    }
    setWorking(true);
    setPageError("");
    try {
      const result = await requestJson<{ ok: boolean; account: { email: string } }>(
        "/api/admin/account",
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: accountEmailDraft,
            currentPassword,
            newPassword,
          }),
        },
      );
      setAccountEmail(result.account.email);
      setAccountEmailDraft(result.account.email);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      showNotice("Admin account updated.");
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Could not update admin account.");
    } finally {
      setWorking(false);
    }
  }

  function showNotice(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3500);
  }

  function startEdit(item?: AdminPackage) {
    setEditing(item
      ? { id: item.id, category: structuredClone(item.category) }
      : { id: null, category: newCategory() });
    setPackageImageFile(null);
    setNotice("");
  }

  function updateDraft(update: (category: Category) => Category) {
    setEditing((current) => current ? { ...current, category: update(current.category) } : current);
  }

  function updatePackageItems(group: "items" | "extras", items: PriceItem[]) {
    updateDraft((category) => group === "items"
      ? { ...category, items }
      : { ...category, extras: category.extras ? { ...category.extras, items } : { title: "Optional extras", items } });
  }

  async function savePackage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;
    setWorking(true);
    try {
      const form = new FormData();
      form.set("category", JSON.stringify(editing.category));
      if (packageImageFile) form.set("imageFile", packageImageFile);
      await requestJson(editing.id ? `/api/admin/packages/${editing.id}` : "/api/admin/packages", {
        method: editing.id ? "PATCH" : "POST",
        body: form,
      });
      setEditing(null);
      setPackageImageFile(null);
      await loadData();
      showNotice("Pricing package saved.");
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Could not save package.");
    } finally {
      setWorking(false);
    }
  }

  async function togglePackage(item: AdminPackage) {
    try {
      await requestJson(`/api/admin/packages/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !item.isActive }),
      });
      await loadData();
      showNotice(item.isActive ? "Package hidden from the website." : "Package published on the website.");
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Could not update package.");
    }
  }

  async function deletePackage(item: AdminPackage) {
    if (!window.confirm(`Permanently delete "${item.category.title}"?`)) return;
    try {
      await requestJson(`/api/admin/packages/${item.id}`, { method: "DELETE" });
      await loadData();
      showNotice("Pricing package deleted.");
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Could not delete package.");
    }
  }

  async function saveGallery(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setWorking(true);
    setPageError("");
    const form = new FormData();
    form.set("title", galleryDraft.title);
    try {
      if (galleryDraft.beforeFile) {
        form.set("beforeFile", await prepareGalleryUpload(galleryDraft.beforeFile));
      }
      if (galleryDraft.afterFile) {
        form.set("afterFile", await prepareGalleryUpload(galleryDraft.afterFile));
      }
      await requestJson(
        galleryDraft.id ? `/api/admin/gallery/${galleryDraft.id}` : "/api/admin/gallery",
        { method: galleryDraft.id ? "PATCH" : "POST", body: form },
      );
      setGalleryDraft(emptyGalleryDraft);
      setGalleryReset((value) => value + 1);
      await loadData();
      showNotice(galleryDraft.id ? "Gallery item updated." : "Before/after images added.");
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Could not save gallery item.");
    } finally {
      setWorking(false);
    }
  }

  async function deleteGallery(item: GalleryItem) {
    if (!window.confirm(`Delete "${item.title}" and its uploaded images?`)) return;
    try {
      await requestJson(`/api/admin/gallery/${item.id}`, { method: "DELETE" });
      await loadData();
      showNotice("Gallery item deleted.");
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Could not delete gallery item.");
    }
  }

  async function changeQuoteStatus(item: QuoteRequest, status: QuoteRequest["status"]) {
    try {
      await requestJson(`/api/admin/quotes/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      await loadData();
      showNotice("Quote request status updated.");
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Could not update quote request.");
    }
  }

  async function deleteQuote(item: QuoteRequest) {
    if (!window.confirm(`Delete the quote request from ${item.name}?`)) return;
    try {
      await requestJson(`/api/admin/quotes/${item.id}`, { method: "DELETE" });
      await loadData();
      showNotice("Quote request deleted.");
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Could not delete quote request.");
    }
  }

  async function changeBookingStatus(item: BookingRequest, status: BookingRequest["status"]) {
    try {
      await requestJson(`/api/admin/bookings/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      await loadData();
      showNotice("Booking status updated.");
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Could not update booking status.");
    }
  }

  async function deleteBooking(item: BookingRequest) {
    if (!window.confirm(`Delete the booking request from ${item.name}?`)) return;
    try {
      await requestJson(`/api/admin/bookings/${item.id}`, { method: "DELETE" });
      await loadData();
      showNotice("Booking request deleted.");
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Could not delete booking request.");
    }
  }

  return (
    <AdminShell active={section} onNavigate={setSection} onLogout={logout}>
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">SHINEX CONTENT MANAGER</span>
          <h1>{currentTitle}</h1>
          <p>Manage your website content and incoming customer enquiries.</p>
        </div>
        <span className="admin-secure-pill"><i /> Admin workspace</span>
      </div>

      {pageError && <div className="admin-alert" role="alert">{pageError}<button type="button" onClick={() => setPageError("")}>×</button></div>}
      {notice && <div className="admin-notice" role="status">{notice}</div>}
      {loading && <div className="admin-loading">Loading your workspace…</div>}
      {!loading && section === "overview" && (
        <section className="admin-overview">
          <div className="admin-welcome-banner">
            <div><span>YOUR BUSINESS, AT A GLANCE</span><h2>Everything is in one place.</h2><p>Review new enquiries and keep your services up to date.</p></div>
            <button type="button" onClick={() => setSection("bookings")}>View booking requests <span>→</span></button>
          </div>
          <div className="admin-stat-grid">
            <button type="button" onClick={() => setSection("packages")}><span className="admin-stat-icon">◇</span><small>Pricing packages</small><strong>{summary.packages}</strong><em>Manage services and prices <b>→</b></em></button>
            <button type="button" onClick={() => setSection("gallery")}><span className="admin-stat-icon">▧</span><small>Gallery projects</small><strong>{summary.galleryItems}</strong><em>Manage before & after <b>→</b></em></button>
            <button type="button" onClick={() => setSection("quotes")}><span className="admin-stat-icon">✉</span><small>Quote requests</small><strong>{summary.quoteRequests}</strong><em>{summary.newRequests} new enquiries <b>→</b></em></button>
            <button type="button" onClick={() => setSection("bookings")}><span className="admin-stat-icon">▣</span><small>Booking requests</small><strong>{summary.bookings}</strong><em>{summary.newBookings} awaiting review <b>→</b></em></button>
          </div>
          <section className="admin-panel">
            <div className="admin-panel-heading"><div><h2>Latest enquiries</h2><p>Recent requests submitted from your website.</p></div><button type="button" className="admin-text-button" onClick={() => setSection("quotes")}>View all →</button></div>
            {quotes.length ? <QuoteTable requests={quotes.slice(0, 5)} onStatus={changeQuoteStatus} onDelete={deleteQuote} compact /> : <div className="admin-empty">No quote requests yet. New enquiries will appear here.</div>}
          </section>
        </section>
      )}

      {!loading && section === "packages" && (
        <section className="admin-panel">
          <div className="admin-panel-heading"><div><h2>Services & pricing</h2><p>Published services appear on the Services and Pricing pages.</p></div><button type="button" className="admin-primary-button" onClick={() => startEdit()}>＋ Add service</button></div>
          {editing && (
            <form className="admin-editor" onSubmit={savePackage}>
              <div className="admin-editor-heading"><div><span>{editing.id ? "EDIT SERVICE & PRICING" : "NEW SERVICE & PRICING"}</span><h3>{editing.id ? "Update service details" : "Create a service and its pricing"}</h3></div><button type="button" className="admin-icon-button" onClick={() => setEditing(null)} aria-label="Close editor">×</button></div>
              <div className="admin-form-grid">
                <label>Service name<input value={editing.category.title} maxLength={160} onChange={(event) => updateDraft((c) => ({ ...c, title: event.target.value }))} required /></label>
                <label>URL slug<input value={editing.category.slug} maxLength={80} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" onChange={(event) => updateDraft((c) => ({ ...c, slug: event.target.value }))} placeholder="end-of-lease-cleaning" required /></label>
                <label>Short label<input value={editing.category.short} maxLength={80} onChange={(event) => updateDraft((c) => ({ ...c, short: event.target.value }))} required /></label>
                <label>Icon / emoji<input value={editing.category.icon} maxLength={20} onChange={(event) => updateDraft((c) => ({ ...c, icon: event.target.value }))} /></label>
                <label>Pricing type<select value={editing.category.type} onChange={(event) => updateDraft((c) => ({ ...c, type: event.target.value as Category["type"] }))}><option value="fixed">Fixed</option><option value="hourly">Hourly</option><option value="mixed">Mixed</option></select></label>
                <label className="admin-wide-field">Customer-facing description<textarea rows={3} maxLength={1000} value={editing.category.summary} onChange={(event) => updateDraft((c) => ({ ...c, summary: event.target.value }))} required /></label>
                <div className="admin-package-image-field admin-wide-field">
                  <label>
                    Service image (optional)
                    <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setPackageImageFile(event.target.files?.[0] ?? null)} />
                    <small>JPEG, PNG or WebP, up to 8 MB. This image appears on the pricing card and the right side of the detailed service hero.</small>
                  </label>
                  {(packageImagePreview || editing.category.image) && (
                    <div className="admin-package-image-preview">
                      <img src={packageImagePreview || editing.category.image} alt="" />
                      <button
                        type="button"
                        className="admin-secondary-button"
                        onClick={() => {
                          setPackageImageFile(null);
                          updateDraft((c) => ({ ...c, image: undefined }));
                        }}
                      >
                        Remove image
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="admin-editor-subheading"><div><h4>Prices & options</h4><p>Add prices, ranges, units, or quote-only items.</p></div></div>
              <PackageItems
                items={editing.category.items}
                onChange={(index, item) => updatePackageItems("items", editing.category.items.map((current, i) => i === index ? item : current))}
                onRemove={(index) => updatePackageItems("items", editing.category.items.filter((_, i) => i !== index))}
                onAdd={() => updatePackageItems("items", [...editing.category.items, { name: "", price: { min: 0 } }])}
              />
              <label className="admin-toggle-row"><input type="checkbox" checked={Boolean(editing.category.extras)} onChange={(event) => updateDraft((c) => ({
                ...c,
                extras: event.target.checked
                  ? c.extras ?? { title: "Optional extras", items: [{ name: "", price: { min: 0 } }] }
                  : undefined,
              }))} /> Include optional extras in this package</label>
              {editing.category.extras && (
                <>
                  <label className="admin-extra-title">Extras heading<input value={editing.category.extras.title} maxLength={160} onChange={(event) => updateDraft((c) => c.extras ? { ...c, extras: { ...c.extras, title: event.target.value } } : c)} /></label>
                  <PackageItems
                    items={editing.category.extras.items}
                    onChange={(index, item) => updateDraft((c) => c.extras
                      ? { ...c, extras: { ...c.extras, items: c.extras.items.map((current, i) => i === index ? item : current) } }
                      : c)}
                    onRemove={(index) => updateDraft((c) => c.extras
                      ? { ...c, extras: { ...c.extras, items: c.extras.items.filter((_, i) => i !== index) } }
                      : c)}
                    onAdd={() => updateDraft((c) => c.extras
                      ? { ...c, extras: { ...c.extras, items: [...c.extras.items, { name: "", price: { min: 0 } }] } }
                      : c)}
                  />
                </>
              )}
              <label className="admin-wide-field admin-notes-field">
                Additional pricing notes (one per line)
                <textarea
                  rows={3}
                  value={(editing.category.notes ?? []).join("\n")}
                  onChange={(event) => updateDraft((c) => ({
                    ...c,
                    notes: event.target.value.split("\n").map((note) => note.trim()).filter(Boolean),
                  }))}
                />
              </label>
              <label className="admin-toggle-row"><input type="checkbox" checked={Boolean(editing.category.customExtras)} onChange={(event) => updateDraft((c) => ({ ...c, customExtras: event.target.checked }))} /> Allow customers to request custom extras</label>
              <label className="admin-toggle-row"><input type="checkbox" checked={Boolean(editing.category.contracts)} onChange={(event) => updateDraft((c) => ({
                ...c,
                contracts: event.target.checked
                  ? c.contracts ?? { title: "Ongoing cleaning contracts", text: "", options: [] }
                  : undefined,
              }))} /> Show recurring contract options</label>
              {editing.category.contracts && (
                <div className="admin-form-grid admin-contract-fields">
                  <label>Contract section title<input value={editing.category.contracts.title} maxLength={160} onChange={(event) => updateDraft((c) => c.contracts ? { ...c, contracts: { ...c.contracts, title: event.target.value } } : c)} /></label>
                  <label>Schedule options (comma-separated)<input value={editing.category.contracts.options.join(", ")} onChange={(event) => updateDraft((c) => c.contracts ? { ...c, contracts: { ...c.contracts, options: event.target.value.split(",").map((option) => option.trim()).filter(Boolean) } } : c)} /></label>
                  <label className="admin-wide-field">Contract description<textarea rows={2} maxLength={1000} value={editing.category.contracts.text} onChange={(event) => updateDraft((c) => c.contracts ? { ...c, contracts: { ...c.contracts, text: event.target.value } } : c)} /></label>
                </div>
              )}
              <div className="admin-editor-actions"><button type="button" className="admin-secondary-button" onClick={() => setEditing(null)}>Cancel</button><button type="submit" className="admin-primary-button" disabled={working}>{working ? "Saving…" : "Save package"}</button></div>
            </form>
          )}
          <div className="admin-package-list">
            {packages.map((item) => (
              <article className="admin-package-card" key={item.id}>
                <span className="admin-package-icon">{item.category.image
                  ? <img src={item.category.image} alt="" />
                  : item.category.icon || "◇"}</span>
                <div className="admin-package-copy"><h3>{item.category.title}</h3><p>{item.category.items.length} price options · /{item.category.slug}</p></div>
                <button type="button" className={`admin-status-toggle ${item.isActive ? "is-active" : ""}`} onClick={() => togglePackage(item)} aria-label={`${item.isActive ? "Hide" : "Publish"} ${item.category.title}`}><i />{item.isActive ? "Published" : "Hidden"}</button>
                <button type="button" className="admin-secondary-button" onClick={() => startEdit(item)}>Edit</button>
                <button type="button" className="admin-icon-button admin-danger" aria-label={`Delete ${item.category.title}`} onClick={() => deletePackage(item)}>×</button>
              </article>
            ))}
            {!packages.length && <div className="admin-empty">No pricing packages found.</div>}
          </div>
        </section>
      )}

      {!loading && section === "gallery" && (
        <section className="admin-panel">
          <div className="admin-panel-heading"><div><h2>Before & after gallery</h2><p>Upload project images to display on your website. JPEG, PNG or WebP up to 8 MB each.</p></div></div>
          <form className="admin-gallery-form" onSubmit={saveGallery} key={`${galleryDraft.id ?? "new"}-${galleryReset}`}>
            <div className="admin-editor-heading"><div><span>{galleryDraft.id ? "EDIT PROJECT" : "ADD A PROJECT"}</span><h3>{galleryDraft.id ? "Update gallery item" : "Upload before & after photos"}</h3></div></div>
            <label>Project title<input required maxLength={160} value={galleryDraft.title} onChange={(event) => setGalleryDraft((current) => ({ ...current, title: event.target.value }))} /></label>
            <div className="admin-form-grid">
              <label>Before image{galleryDraft.id && <small>Leave empty to keep the current image.</small>}<input type="file" accept="image/jpeg,image/png,image/webp" required={!galleryDraft.id} onChange={(event) => setGalleryDraft((current) => ({ ...current, beforeFile: event.target.files?.[0] ?? null }))} /></label>
              <label>After image{galleryDraft.id && <small>Leave empty to keep the current image.</small>}<input type="file" accept="image/jpeg,image/png,image/webp" required={!galleryDraft.id} onChange={(event) => setGalleryDraft((current) => ({ ...current, afterFile: event.target.files?.[0] ?? null }))} /></label>
            </div>
            <div className="admin-editor-actions">{galleryDraft.id && <button type="button" className="admin-secondary-button" onClick={() => { setGalleryDraft(emptyGalleryDraft); setGalleryReset((value) => value + 1); }}>Cancel</button>}<button type="submit" className="admin-primary-button" disabled={working}>{working ? "Uploading…" : galleryDraft.id ? "Save changes" : "Add to gallery"}</button></div>
          </form>
          <div className="admin-gallery-grid">
            {gallery.map((item) => (
              <article className="admin-gallery-card" key={item.id}>
                <div className="admin-gallery-images"><div><img src={item.before} alt={`${item.title} before`} /><span>BEFORE</span></div><div><img src={item.after} alt={`${item.title} after`} /><span>AFTER</span></div></div>
                <div className="admin-gallery-card-footer"><strong>{item.title}</strong><div><button type="button" className="admin-text-button" onClick={() => { setGalleryDraft({ id: item.id, title: item.title, beforeFile: null, afterFile: null }); setGalleryReset((value) => value + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button><button type="button" className="admin-text-button admin-danger" onClick={() => deleteGallery(item)}>Delete</button></div></div>
              </article>
            ))}
            {!gallery.length && <div className="admin-empty">No before/after photos have been added.</div>}
          </div>
        </section>
      )}

      {!loading && section === "quotes" && (
        <section className="admin-panel">
          <div className="admin-panel-heading"><div><h2>Customer enquiries</h2><p>Review quote requests and track their progress.</p></div><span className="admin-count-pill">{quotes.length} requests</span></div>
          {quotes.length ? <QuoteTable requests={quotes} onStatus={changeQuoteStatus} onDelete={deleteQuote} /> : <div className="admin-empty">No quote requests yet. Your website enquiries will appear here.</div>}
        </section>
      )}

      {!loading && section === "bookings" && (
        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div><h2>Customer bookings</h2><p>Review requested dates, property details and customer contact information.</p></div>
            <span className="admin-count-pill">{bookings.length} requests</span>
          </div>
          {bookings.length ? (
            <BookingTable bookings={bookings} onStatus={changeBookingStatus} onDelete={deleteBooking} />
          ) : (
            <div className="admin-empty">No booking requests yet. New requests will appear here.</div>
          )}
        </section>
      )}

      {!loading && section === "account" && (
        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Sign-in credentials</h2>
              <p>Manage the email and password used to access the admin workspace.</p>
            </div>
          </div>
          <form className="admin-editor" onSubmit={saveAccount}>
            <div className="admin-form-grid">
              <label>
                Admin email
                <input
                  type="email"
                  autoComplete="username"
                  value={accountEmailDraft}
                  onChange={(event) => setAccountEmailDraft(event.target.value)}
                  maxLength={254}
                  required
                />
              </label>
              <div className="admin-wide-field">
                <small>Current login: {accountEmail}</small>
              </div>
              <label>
                Current password
                <input
                  type="password"
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  maxLength={200}
                  placeholder="Required only to change password"
                />
              </label>
              <label>
                New password
                <input
                  type="password"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  minLength={newPassword ? 12 : undefined}
                  maxLength={200}
                  placeholder="Leave blank to keep current password"
                />
              </label>
              <label>
                Confirm new password
                <input
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  minLength={newPassword ? 12 : undefined}
                  maxLength={200}
                />
              </label>
            </div>
            <div className="admin-editor-actions">
              <button type="submit" className="admin-primary-button" disabled={working}>
                {working ? "Saving…" : "Save account"}
              </button>
            </div>
          </form>
        </section>
      )}
    </AdminShell>
  );
}

function QuoteTable({
  requests,
  onStatus,
  onDelete,
  compact = false,
}: {
  requests: QuoteRequest[];
  onStatus: (item: QuoteRequest, status: QuoteRequest["status"]) => void;
  onDelete: (item: QuoteRequest) => void;
  compact?: boolean;
}) {
  return (
    <div className="admin-quote-list">
      {requests.map((item) => (
        <article className="admin-quote-card" key={item.id}>
          <div className="admin-quote-main">
            <div className="admin-quote-customer"><span>{item.name.trim().charAt(0).toUpperCase() || "?"}</span><div><strong>{item.name}</strong><small>{new Date(item.created_at).toLocaleString("en-AU", { dateStyle: "medium", timeStyle: "short" })}</small></div></div>
            <div className="admin-quote-contact"><a href={`mailto:${item.email}`}>{item.email}</a><a href={`tel:${item.phone.replace(/[^\d+]/g, "")}`}>{item.phone}</a></div>
            <div className="admin-quote-service"><strong>{item.service}</strong><small>{[item.package_option, item.suburb].filter(Boolean).join(" · ")}</small></div>
            <div className="admin-quote-actions">
              <label className="admin-status-select"><span className={`admin-quote-status status-${item.status}`}>{statusLabels[item.status]}</span><select aria-label={`Change status for ${item.name}`} value={item.status} onChange={(event) => onStatus(item, event.target.value as QuoteRequest["status"])}>{Object.entries(statusLabels).map(([key, label]) => <option value={key} key={key}>{label}</option>)}</select></label>
              <button type="button" className="admin-text-button admin-danger" onClick={() => onDelete(item)}>Delete</button>
            </div>
          </div>
          {!compact && (item.details || item.preferred_date) && <div className="admin-quote-details">{item.preferred_date && <span>Preferred date: {item.preferred_date}</span>}{item.details && <p>{item.details}</p>}</div>}
        </article>
      ))}
    </div>
  );
}

function BookingTable({
  bookings,
  onStatus,
  onDelete,
}: {
  bookings: BookingRequest[];
  onStatus: (item: BookingRequest, status: BookingRequest["status"]) => void;
  onDelete: (item: BookingRequest) => void;
}) {
  return (
    <div className="admin-quote-list">
      {bookings.map((item) => (
        <article className="admin-quote-card admin-booking-card" key={item.id}>
          <div className="admin-quote-main">
            <div className="admin-quote-customer">
              <span>{item.name.trim().charAt(0).toUpperCase() || "?"}</span>
              <div>
                <strong>{item.name}</strong>
                <small>Request #{item.id} · {new Date(item.created_at).toLocaleString("en-AU", { dateStyle: "medium", timeStyle: "short" })}</small>
              </div>
            </div>
            <div className="admin-quote-contact">
              <a href={`mailto:${item.email}`}>{item.email}</a>
              <a href={`tel:${item.phone.replace(/[^\d+]/g, "")}`}>{item.phone}</a>
            </div>
            <div className="admin-quote-service">
              <strong>{item.service}</strong>
              <small>{item.package_option || item.frequency}</small>
            </div>
            <div className="admin-quote-actions">
              <label className="admin-status-select">
                <span className={`admin-quote-status status-${item.status}`}>{bookingStatusLabels[item.status]}</span>
                <select
                  aria-label={`Change booking status for ${item.name}`}
                  value={item.status}
                  onChange={(event) => onStatus(item, event.target.value as BookingRequest["status"])}
                >
                  {Object.entries(bookingStatusLabels).map(([key, label]) => (
                    <option value={key} key={key}>{label}</option>
                  ))}
                </select>
              </label>
              <button type="button" className="admin-text-button admin-danger" onClick={() => onDelete(item)}>Delete</button>
            </div>
          </div>
          <div className="admin-quote-details admin-booking-details">
            <span>Preferred: {item.preferred_date} · {item.time_preference}</span>
            <p><strong>Address:</strong> {item.address}, {item.suburb}</p>
            <p>
              <strong>Property:</strong> {item.property_type}
              {" · "}{item.bedrooms ?? "—"} bedrooms
              {" · "}{item.bathrooms ?? "—"} bathrooms
              {" · "}{item.frequency}
            </p>
            {item.notes && <p><strong>Notes:</strong> {item.notes}</p>}
            <p>
              <strong>Email notifications:</strong>{" "}
              <span className={`admin-quote-status status-email-${item.email_status}`}>
                {emailStatusLabels[item.email_status]}
              </span>
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
