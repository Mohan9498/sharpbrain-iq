import React, { useState } from 'react';
import { CheckCircle2, Film, ImagePlus, Plus, Trash2, Upload } from 'lucide-react';
import { CustomSelect } from '../../components/common/CustomSelect';
import { ProgramIcon } from '../../components/common/ProgramIcon';
import { useCms } from '../../context/CmsContext';
import type {
  ProductContentCard,
  ProductHeaderImage,
  ProductsPageContent,
  ProductVideoItem,
  ProgramAccent,
  ProgramIconName,
} from '../../types/cms';
import { deleteMediaRef, saveMediaFile, useResolvedMediaUrl } from '../../utils/mediaStorage';
import { AdminLayout } from './AdminLayout';

const CARD_ICONS: { value: ProgramIconName; label: string }[] = [
  { value: 'layers', label: 'Layers' },
  { value: 'target', label: 'Target' },
  { value: 'sparkles', label: 'Sparkles' },
  { value: 'eye', label: 'Eye' },
  { value: 'compass', label: 'Compass' },
  { value: 'gitBranch', label: 'Branch' },
  { value: 'grid', label: 'Grid' },
  { value: 'puzzle', label: 'Puzzle' },
];

const CARD_ACCENTS: { value: ProgramAccent; label: string }[] = [
  { value: 'lavender', label: 'Lavender' },
  { value: 'sage', label: 'Green' },
  { value: 'coral', label: 'Gold' },
  { value: 'navy', label: 'Purple' },
  { value: 'slate', label: 'Slate' },
];

function HeaderImagePreview({ url }: { url: string }) {
  const src = useResolvedMediaUrl(url);
  if (!src) {
    return (
      <div className="h-24 w-full rounded-lg border border-dashed border-[#D8C8EC] bg-cream flex items-center justify-center text-[0.78rem] text-ink-muted">
        No image selected
      </div>
    );
  }
  return (
    <img
      src={src}
      alt="Header preview"
      className="h-24 w-full rounded-lg object-cover border border-border-warm"
    />
  );
}

function VideoPreview({ url }: { url: string }) {
  const src = useResolvedMediaUrl(url);
  if (!src || !url) {
    return (
      <div className="h-36 w-full rounded-lg border border-dashed border-[#D8C8EC] bg-cream flex items-center justify-center text-[0.8rem] text-ink-muted">
        Upload a video file or paste a video URL
      </div>
    );
  }
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    return (
      <div className="h-36 w-full rounded-lg border border-border-warm bg-purple-tint flex items-center justify-center px-3 text-center text-[0.82rem] font-medium text-purple">
        YouTube link ready: {url}
      </div>
    );
  }
  return (
    <video
      src={src}
      controls
      preload="metadata"
      className="h-36 w-full rounded-lg bg-[#160928] object-contain"
    />
  );
}

export function AdminProductsPage() {
  const { store, updateSiteContent } = useCms();
  const initial: ProductsPageContent = store.siteContent.productsPage ?? {
    badge: 'Our Products',
    heading: 'SharpBrain IQ Learning Kits & Tools',
    description:
      'Explore our hands-on cognitive kits, visual thinking cards, and guided learning tools crafted to build focus, memory, and problem-solving at home.',
    headerImages: [],
    videos: [],
    explanationHeading: 'How Our Products Support Everyday Brain Growth',
    explanationBody: '',
    productCards: [],
  };

  const [draft, setDraft] = useState<ProductsPageContent>({
    ...initial,
    headerImages: [...(initial.headerImages ?? [])],
    videos: [...(initial.videos ?? [])],
    productCards: [...(initial.productCards ?? [])],
  });
  const [saved, setSaved] = useState(false);
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  const persist = (next: ProductsPageContent) => {
    setDraft(next);
    updateSiteContent({ productsPage: next });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteContent({ productsPage: draft });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const addHeaderImage = () => {
    const item: ProductHeaderImage = {
      id: `prod-img-${Date.now()}`,
      imageUrl: '',
      caption: '',
    };
    persist({ ...draft, headerImages: [...draft.headerImages, item] });
  };

  const updateHeaderImage = (id: string, patch: Partial<ProductHeaderImage>) => {
    setSaved(false);
    setDraft((prev) => ({
      ...prev,
      headerImages: prev.headerImages.map((img) => (img.id === id ? { ...img, ...patch } : img)),
    }));
  };

  const removeHeaderImage = async (id: string) => {
    const target = draft.headerImages.find((img) => img.id === id);
    if (target?.imageUrl) await deleteMediaRef(target.imageUrl);
    persist({
      ...draft,
      headerImages: draft.headerImages.filter((img) => img.id !== id),
    });
  };

  const handleImageFileUpload = async (id: string, files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingId(id);
    try {
      const prev = draft.headerImages.find((img) => img.id === id);
      if (prev?.imageUrl) await deleteMediaRef(prev.imageUrl);
      const [first, ...rest] = Array.from(files);
      const firstRef = await saveMediaFile(first, 'prod-img');
      const extraImages: ProductHeaderImage[] = [];
      for (const extra of rest) {
        const ref = await saveMediaFile(extra, 'prod-img');
        extraImages.push({
          id: `prod-img-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          imageUrl: ref,
          caption: extra.name.replace(/\.[^.]+$/, ''),
        });
      }
      const next: ProductsPageContent = {
        ...draft,
        headerImages: [
          ...draft.headerImages.map((img) =>
            img.id === id ? { ...img, imageUrl: firstRef } : img
          ),
          ...extraImages,
        ],
      };
      persist(next);
    } finally {
      setUploadingId(null);
    }
  };

  const handleMultipleImagesUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingId('bulk-images');
    try {
      const added: ProductHeaderImage[] = [];
      for (const file of Array.from(files)) {
        const ref = await saveMediaFile(file, 'prod-img');
        added.push({
          id: `prod-img-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          imageUrl: ref,
          caption: file.name.replace(/\.[^.]+$/, ''),
        });
      }
      persist({ ...draft, headerImages: [...draft.headerImages, ...added] });
    } finally {
      setUploadingId(null);
    }
  };

  const addVideo = () => {
    const item: ProductVideoItem = {
      id: `prod-vid-${Date.now()}`,
      title: '',
      description: '',
      videoUrl: '',
    };
    persist({ ...draft, videos: [...draft.videos, item] });
  };

  const updateVideo = (id: string, patch: Partial<ProductVideoItem>) => {
    setSaved(false);
    setDraft((prev) => ({
      ...prev,
      videos: prev.videos.map((v) => (v.id === id ? { ...v, ...patch } : v)),
    }));
  };

  const removeVideo = async (id: string) => {
    const target = draft.videos.find((v) => v.id === id);
    if (target?.videoUrl) await deleteMediaRef(target.videoUrl);
    persist({
      ...draft,
      videos: draft.videos.filter((v) => v.id !== id),
    });
  };

  const handleVideoFileUpload = async (id: string, files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingId(id);
    try {
      const prev = draft.videos.find((v) => v.id === id);
      if (prev?.videoUrl) await deleteMediaRef(prev.videoUrl);
      const [first, ...rest] = Array.from(files);
      const firstRef = await saveMediaFile(first, 'prod-vid');
      const defaultTitle = first.name.replace(/\.[^.]+$/, '');
      const extraVideos: ProductVideoItem[] = [];
      for (const extra of rest) {
        const ref = await saveMediaFile(extra, 'prod-vid');
        extraVideos.push({
          id: `prod-vid-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: extra.name.replace(/\.[^.]+$/, ''),
          description: '',
          videoUrl: ref,
        });
      }
      const next: ProductsPageContent = {
        ...draft,
        videos: [
          ...draft.videos.map((v) =>
            v.id === id
              ? { ...v, videoUrl: firstRef, title: v.title.trim() ? v.title : defaultTitle }
              : v
          ),
          ...extraVideos,
        ],
      };
      persist(next);
    } finally {
      setUploadingId(null);
    }
  };

  const handleMultipleVideosUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingId('bulk-videos');
    try {
      const added: ProductVideoItem[] = [];
      for (const file of Array.from(files)) {
        const ref = await saveMediaFile(file, 'prod-vid');
        added.push({
          id: `prod-vid-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: file.name.replace(/\.[^.]+$/, ''),
          description: '',
          videoUrl: ref,
        });
      }
      persist({ ...draft, videos: [...draft.videos, ...added] });
    } finally {
      setUploadingId(null);
    }
  };

  const addProductCard = () => {
    const cards = draft.productCards ?? [];
    const defaultAccent = CARD_ACCENTS[cards.length % CARD_ACCENTS.length].value;
    const defaultIcon = CARD_ICONS[cards.length % CARD_ICONS.length].value;
    const item: ProductContentCard = {
      id: `prod-card-${Date.now()}`,
      title: '',
      summary: '',
      detail: '',
      iconName: defaultIcon,
      accent: defaultAccent,
    };
    persist({ ...draft, productCards: [...cards, item] });
  };

  const updateProductCard = (id: string, patch: Partial<ProductContentCard>) => {
    setSaved(false);
    setDraft((prev) => ({
      ...prev,
      productCards: (prev.productCards ?? []).map((card) =>
        card.id === id ? { ...card, ...patch } : card
      ),
    }));
  };

  const removeProductCard = (id: string) => {
    persist({
      ...draft,
      productCards: (draft.productCards ?? []).filter((card) => card.id !== id),
    });
  };

  return (
    <AdminLayout
      title="Our Products"
      subtitle="Manage the Our Products header texts, pictures, and product advertisement videos."
    >
      <form onSubmit={handleSave} className="space-y-6">
        {/* Header Texts */}
        <section className="rounded-xl border border-border-warm bg-white p-4 sm:p-6 space-y-4">
          <h2 className="font-display text-[1.05rem] font-semibold text-purple">
            Header Text
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block space-y-1">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Badge Label</span>
              <input
                type="text"
                value={draft.badge}
                onChange={(e) => {
                  setSaved(false);
                  setDraft((prev) => ({ ...prev, badge: e.target.value }));
                }}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2.5 text-[0.9rem] focus:border-purple focus:outline-none"
              />
            </label>
            <label className="block space-y-1 sm:col-span-2">
              <span className="text-[0.82rem] font-medium text-ink-secondary">Main Heading</span>
              <input
                type="text"
                value={draft.heading}
                onChange={(e) => {
                  setSaved(false);
                  setDraft((prev) => ({ ...prev, heading: e.target.value }));
                }}
                className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2.5 text-[0.9rem] focus:border-purple focus:outline-none"
              />
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">
              Header Description
            </span>
            <textarea
              rows={3}
              value={draft.description}
              onChange={(e) => {
                setSaved(false);
                setDraft((prev) => ({ ...prev, description: e.target.value }));
              }}
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2.5 text-[0.9rem] focus:border-purple focus:outline-none"
            />
          </label>
        </section>

        {/* Header Pictures */}
        <section className="rounded-xl border border-border-warm bg-white p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-[1.05rem] font-semibold text-purple">
                Header Pictures
              </h2>
              <p className="text-[0.8rem] text-ink-muted">
                Upload images from your device or paste an image URL to display in the Our Products header.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 rounded-lg bg-purple px-3.5 py-2 text-[0.82rem] font-semibold text-white hover:bg-purple-hover transition-colors cursor-pointer">
                <Upload className="h-4 w-4" />
                <span>{uploadingId === 'bulk-images' ? 'Uploading…' : 'Upload Multiple Pictures'}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="sr-only"
                  onChange={(e) => {
                    void handleMultipleImagesUpload(e.target.files);
                    e.currentTarget.value = '';
                  }}
                />
              </label>
              <button
                type="button"
                onClick={addHeaderImage}
                className="inline-flex items-center gap-1.5 rounded-lg border border-purple-border bg-purple-soft px-3.5 py-2 text-[0.82rem] font-semibold text-purple hover:bg-purple hover:text-white transition-colors cursor-pointer"
              >
                <ImagePlus className="h-4 w-4" />
                Add Empty Slot
              </button>
            </div>
          </div>

          {draft.headerImages.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {draft.headerImages.map((img, idx) => (
                <div
                  key={img.id}
                  className="rounded-xl border border-border-warm bg-cream/60 p-3.5 space-y-3"
                >
                  <HeaderImagePreview url={img.imageUrl} />

                  <label className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-purple-border bg-white px-3 py-2 text-[0.82rem] font-semibold text-purple hover:bg-purple-soft transition-colors cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploadingId === img.id ? 'Uploading…' : 'Upload Picture'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="sr-only"
                      onChange={(e) => {
                        void handleImageFileUpload(img.id, e.target.files);
                        e.currentTarget.value = '';
                      }}
                    />
                  </label>

                  <input
                    type="url"
                    aria-label={`Picture ${idx + 1} URL`}
                    placeholder="Or paste image URL (https://...)"
                    value={img.imageUrl.startsWith('idb://') ? '' : img.imageUrl}
                    onChange={(e) => updateHeaderImage(img.id, { imageUrl: e.target.value })}
                    className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.84rem] focus:border-purple focus:outline-none"
                  />

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      aria-label={`Picture ${idx + 1} caption`}
                      placeholder="Caption (optional)"
                      value={img.caption}
                      onChange={(e) => updateHeaderImage(img.id, { caption: e.target.value })}
                      className="flex-1 rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.84rem] focus:border-purple focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeHeaderImage(img.id)}
                      aria-label={`Remove picture ${idx + 1}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-warm bg-white text-gold-ink hover:bg-gold-soft cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Product Videos */}
        <section className="rounded-xl border border-border-warm bg-white p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-[1.05rem] font-semibold text-purple">
                Product Videos
              </h2>
              <p className="text-[0.8rem] text-ink-muted">
                Upload as many MP4/WebM videos as you want (or paste YouTube / video URLs). They will play together with your pictures in the product advertisement showcase.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 rounded-lg bg-purple px-3.5 py-2 text-[0.82rem] font-semibold text-white hover:bg-purple-hover transition-colors cursor-pointer">
                <Upload className="h-4 w-4" />
                <span>{uploadingId === 'bulk-videos' ? 'Uploading…' : 'Upload Multiple Videos'}</span>
                <input
                  type="file"
                  accept="video/*"
                  multiple
                  className="sr-only"
                  onChange={(e) => {
                    void handleMultipleVideosUpload(e.target.files);
                    e.currentTarget.value = '';
                  }}
                />
              </label>
              <button
                type="button"
                onClick={addVideo}
                className="inline-flex items-center gap-1.5 rounded-lg border border-purple-border bg-purple-soft px-3.5 py-2 text-[0.82rem] font-semibold text-purple hover:bg-purple hover:text-white transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Add Empty Slot
              </button>
            </div>
          </div>

          {draft.videos.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#D8C8EC] bg-cream/60 p-6 text-center space-y-2">
              <Film className="h-6 w-6 text-purple mx-auto" />
              <p className="text-[0.86rem] text-ink-secondary">
                No product videos added yet. Click <strong>Add Product Video</strong> to upload 2–3 videos.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {draft.videos.map((video, idx) => (
                <div
                  key={video.id}
                  className="rounded-xl border border-border-warm bg-cream/60 p-3.5 space-y-3"
                >
                  <VideoPreview url={video.videoUrl} />

                  <label className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-purple-border bg-white px-3 py-2 text-[0.82rem] font-semibold text-purple hover:bg-purple-soft transition-colors cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploadingId === video.id ? 'Uploading…' : 'Upload Video File'}</span>
                    <input
                      type="file"
                      accept="video/*"
                      multiple
                      className="sr-only"
                      onChange={(e) => {
                        void handleVideoFileUpload(video.id, e.target.files);
                        e.currentTarget.value = '';
                      }}
                    />
                  </label>

                  <input
                    type="url"
                    aria-label={`Video ${idx + 1} URL`}
                    placeholder="Or paste MP4 / YouTube URL"
                    value={video.videoUrl.startsWith('idb://') ? '' : video.videoUrl}
                    onChange={(e) => updateVideo(video.id, { videoUrl: e.target.value })}
                    className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.84rem] focus:border-purple focus:outline-none"
                  />

                  <input
                    type="text"
                    aria-label={`Video ${idx + 1} title`}
                    placeholder="Video title"
                    value={video.title}
                    onChange={(e) => updateVideo(video.id, { title: e.target.value })}
                    className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.86rem] font-medium focus:border-purple focus:outline-none"
                  />

                  <textarea
                    rows={2}
                    aria-label={`Video ${idx + 1} description`}
                    placeholder="Short description about this product..."
                    value={video.description}
                    onChange={(e) => updateVideo(video.id, { description: e.target.value })}
                    className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2.5 text-[0.84rem] focus:border-purple focus:outline-none"
                  />

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => removeVideo(video.id)}
                      aria-label={`Remove video ${idx + 1}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border-warm bg-white px-3 py-2 text-[0.8rem] font-medium text-gold-ink hover:bg-gold-soft cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Product Explanation & Content Cards */}
        <section className="rounded-xl border border-border-warm bg-white p-4 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-[1.05rem] font-semibold text-purple">
                Product Content Cards
              </h2>
              <p className="text-[0.8rem] text-ink-muted">
                Publish separate product content cards. Each card appears in a 4-column expandable grid on the Our Products page.
              </p>
            </div>
            <button
              type="button"
              onClick={addProductCard}
              className="inline-flex items-center gap-1.5 rounded-lg bg-purple px-3.5 py-2 text-[0.82rem] font-semibold text-white hover:bg-purple-hover transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add Product Card
            </button>
          </div>

          <label className="block space-y-1">
            <span className="text-[0.82rem] font-medium text-ink-secondary">
              Section Heading (Optional)
            </span>
            <input
              type="text"
              value={draft.explanationHeading ?? ''}
              onChange={(e) => {
                setSaved(false);
                setDraft((prev) => ({ ...prev, explanationHeading: e.target.value }));
              }}
              placeholder="How Our Products Support Everyday Brain Growth"
              className="w-full rounded-lg border border-[#E0D6EA] px-3.5 py-2.5 text-[0.9rem] focus:border-purple focus:outline-none"
            />
          </label>

          {(draft.productCards ?? []).length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#D8C8EC] bg-cream/60 p-6 text-center space-y-2">
              <p className="text-[0.86rem] text-ink-secondary">
                No product cards added yet. Click <strong>Add Product Card</strong> to publish separate expandable cards.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {(draft.productCards ?? []).map((card, idx) => (
                <div
                  key={card.id}
                  className="rounded-2xl border border-border-warm bg-cream/60 p-4 space-y-3 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2">
                    <ProgramIcon name={card.iconName} accent={card.accent} size="md" />
                    <button
                      type="button"
                      onClick={() => removeProductCard(card.id)}
                      aria-label={`Remove product card ${idx + 1}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-warm bg-white text-gold-ink hover:bg-gold-soft cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <CustomSelect
                      ariaLabel={`Card ${idx + 1} icon`}
                      value={card.iconName}
                      options={CARD_ICONS}
                      onChange={(val) =>
                        updateProductCard(card.id, { iconName: val as ProgramIconName })
                      }
                      buttonClassName="rounded-lg border-[#E0D6EA] px-2.5 py-2 text-[0.8rem]"
                    />
                    <CustomSelect
                      ariaLabel={`Card ${idx + 1} color`}
                      value={card.accent}
                      options={CARD_ACCENTS}
                      menuAlign="right"
                      onChange={(val) =>
                        updateProductCard(card.id, { accent: val as ProgramAccent })
                      }
                      buttonClassName="rounded-lg border-[#E0D6EA] px-2.5 py-2 text-[0.8rem]"
                    />
                  </div>

                  <input
                    type="text"
                    aria-label={`Card ${idx + 1} title`}
                    placeholder="Card title (e.g. Memory Kit)"
                    value={card.title}
                    onChange={(e) => updateProductCard(card.id, { title: e.target.value })}
                    className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2 text-[0.88rem] font-semibold text-purple-deep focus:border-purple focus:outline-none"
                  />

                  <textarea
                    rows={2}
                    aria-label={`Card ${idx + 1} summary`}
                    placeholder="Short card summary..."
                    value={card.summary}
                    onChange={(e) => updateProductCard(card.id, { summary: e.target.value })}
                    className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2 text-[0.82rem] focus:border-purple focus:outline-none"
                  />

                  <textarea
                    rows={3}
                    aria-label={`Card ${idx + 1} details`}
                    placeholder="Expanded details shown when dropdown is clicked..."
                    value={card.detail}
                    onChange={(e) => updateProductCard(card.id, { detail: e.target.value })}
                    className="w-full rounded-lg border border-[#E0D6EA] bg-white px-3 py-2 text-[0.82rem] focus:border-purple focus:outline-none"
                  />
                </div>
              ))}
            </div>
          )}

          
        </section>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div>
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#2D6E4F]">
                <CheckCircle2 className="h-4 w-4" />
                Our Products published to live site.
              </span>
            )}
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto rounded-lg bg-purple px-6 py-3 text-[0.9rem] font-semibold text-white hover:bg-purple-hover transition-colors cursor-pointer"
          >
            Save Our Products
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}
