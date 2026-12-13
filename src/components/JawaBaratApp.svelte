<script lang="ts">
  import {
    heroSlides,
    navCategories,
    filterTabs,
    allDestinations,
    featuredMixIds,
    type TravelCategory,
    type DestinationCard,
  } from '../data/jawaBarat';
  import { Play, X, MapPin, Clock, Sparkles, Tag } from 'lucide-svelte';

  let activeSlideIndex = $state(1); // Start on D'Castello / Keluarga or 04
  let activeCategory = $state<TravelCategory>('keluarga');
  let activeFilter = $state<'semua' | TravelCategory>('semua');
  let selectedDestination = $state<DestinationCard | null>(null);
  let showShowcaseModal = $state(false);
  let showcaseActiveImage = $state('/images/card-dcastello-pin.png');
  let showcaseTitle = $state('Pesona Lengkap Jawa Barat — Keluarga, Menginap, Kuliner & Alam');

  const currentSlide = $derived(heroSlides[activeSlideIndex]);
  const progressPercent = $derived(((activeSlideIndex + 1) / heroSlides.length) * 100);

  const visibleDestinations = $derived(
    activeFilter === 'semua'
      ? featuredMixIds
          .map((id) => allDestinations.find((d) => d.id === id))
          .filter((d): d is DestinationCard => Boolean(d))
      : allDestinations.filter((d) => d.category === activeFilter).slice(0, 4)
  );

  function selectNavCategory(cat: TravelCategory) {
    activeCategory = cat;
    activeFilter = cat;
    const matchIndex = heroSlides.findIndex((s) => s.category === cat);
    if (matchIndex !== -1) {
      activeSlideIndex = matchIndex;
    }
  }

  function nextSlide() {
    activeSlideIndex = (activeSlideIndex + 1) % heroSlides.length;
    activeCategory = heroSlides[activeSlideIndex].category;
  }

  function selectSlide(idx: number) {
    activeSlideIndex = idx;
    activeCategory = heroSlides[idx].category;
  }

  function openShowcase(image: string, title: string) {
    showcaseActiveImage = image;
    showcaseTitle = title;
    showShowcaseModal = true;
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      selectedDestination = null;
      showShowcaseModal = false;
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="min-h-screen bg-black text-white">
  <!-- HERO SECTION -->
  <section class="relative w-full min-h-[88vh] md:min-h-[92vh] flex flex-col justify-between overflow-hidden">
    <!-- Background Image with Crossfade -->
    {#each heroSlides as slide, idx}
      <div
        class="absolute inset-0 transition-opacity duration-700 ease-out pointer-events-none"
        style="opacity: {idx === activeSlideIndex ? 1 : 0};"
      >
        <img
          src={slide.image}
          alt={slide.columns[0].title}
          class="w-full h-full object-cover object-center scale-[1.02]"
        />
      </div>
    {/each}

    <!-- Atmospheric Dark Vignettes -->
    <div
      class="absolute inset-0 pointer-events-none"
      style="background: linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.16) 32%, rgba(0,0,0,0.62) 70%, #000000 100%);"
    ></div>

    <!-- TOP NAVIGATION -->
    <header class="relative z-20 w-full max-w-[1200px] mx-auto px-6 md:px-12 pt-7">
      <div class="flex flex-wrap items-center justify-between gap-4 pb-4">
        <!-- Left Brand -->
        <a href="#top" class="flex items-center gap-2.5 group">
          <span class="w-2.5 h-2.5 rounded-full bg-[#D92323] inline-block transition-transform group-hover:scale-125"></span>
          <span class="font-display font-bold tracking-[0.14em] text-sm md:text-base uppercase text-white">
            TRAVEL
          </span>
        </a>

        <!-- Center Category Links -->
        <nav aria-label="Kategori Liburan Jawa Barat" class="flex items-center gap-5 sm:gap-8 md:gap-11">
          {#each navCategories as cat}
            <button
              type="button"
              onclick={() => selectNavCategory(cat.id)}
              class="relative pb-2 text-xs md:text-[13px] tracking-wide transition-colors cursor-pointer {activeCategory === cat.id
                ? 'text-white font-semibold'
                : 'text-white/70 hover:text-white'}"
            >
              {cat.label}
              {#if activeCategory === cat.id}
                <span class="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-[#D92323]"></span>
              {/if}
            </button>
          {/each}
        </nav>

        <!-- Right Balance Spacer -->
        <div class="hidden md:block w-20"></div>
      </div>

      <!-- Thin Full-Width Divider Line -->
      <div class="w-full h-[1px] bg-white/55"></div>
    </header>

    <!-- HERO MAIN CONTENT -->
    <div class="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-8 flex-1 flex flex-col justify-end">
      <div class="flex items-center justify-between gap-6 mb-14 md:mb-20">
        <!-- Giant Stacked Headline -->
        <div>
          <h1 class="font-display font-black uppercase tracking-[-0.02em] leading-[0.95] text-5xl sm:text-7xl md:text-[5.5rem] text-white drop-shadow-lg">
            <span class="block">{currentSlide.titleTop}</span>
            <span class="block">{currentSlide.titleBottom}</span>
          </h1>
        </div>

        <!-- Right Vertical Step Indicator (03 - 07) -->
        <div class="flex flex-col items-end gap-2.5 select-none">
          {#each heroSlides as slide, idx}
            <button
              type="button"
              onclick={() => selectSlide(idx)}
              class="flex items-center gap-3 cursor-pointer group transition-all"
              aria-label={`Slide ${slide.number}`}
            >
              <span
                class="font-display transition-all duration-300 {idx === activeSlideIndex
                  ? 'text-2xl md:text-3xl font-bold text-white'
                  : 'text-xs md:text-sm font-medium text-white/50 group-hover:text-white/85'}"
              >
                {slide.number}
              </span>
              {#if idx === activeSlideIndex}
                <span class="w-8 md:w-14 h-[1.5px] bg-white inline-block"></span>
              {/if}
            </button>
          {/each}
        </div>
      </div>

      <!-- Lower Hero 3-Column Info Row -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 mb-10">
        {#each currentSlide.columns as col}
          <div class="text-left">
            <p class="text-[11px] md:text-xs leading-[1.6] text-neutral-300/95 max-w-[295px]">
              <span class="text-white font-semibold">{col.title}</span> — {col.description}
            </p>
          </div>
        {/each}
      </div>

      <!-- SWIPE >> Cue + Full-Width Progress Bar -->
      <div>
        <button
          type="button"
          onclick={nextSlide}
          class="font-display font-extrabold text-xs md:text-sm tracking-[0.12em] uppercase text-white hover:text-[#D92323] transition-colors mb-3 inline-flex items-center gap-1.5 cursor-pointer"
        >
          SWIPE <span class="tracking-tighter">&gt;&gt;</span>
        </button>

        <div class="w-full h-[2px] bg-white/80 relative overflow-hidden">
          <div
            class="absolute left-0 top-0 bottom-0 bg-[#D92323] transition-all duration-500 ease-out"
            style="width: {progressPercent}%;"
          ></div>
        </div>
      </div>
    </div>
  </section>

  <!-- MIDDLE SECTION: CURATED RECOMMENDATIONS WITH CATEGORY FILTERS -->
  <section id="rekomendasi" class="w-full bg-black py-16 md:py-24 px-6 md:px-12">
    <div class="max-w-[1140px] mx-auto">
      <!-- Centered Header -->
      <div class="text-center mb-8">
        <p class="text-[11px] md:text-xs text-neutral-400 tracking-wide mb-1.5">
          bingung memilih? wisata keluarga, menginap &amp; kuliner
        </p>
        <h2 class="font-display font-bold text-xl md:text-2xl tracking-tight text-white">
          rekomendasi jawa barat
        </h2>
      </div>

      <!-- Minimalist Editorial Category Filter Tabs -->
      <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 md:mb-12">
        {#each filterTabs as tab}
          <button
            type="button"
            onclick={() => (activeFilter = tab.id)}
            class="px-4 py-1.5 text-[11px] md:text-xs tracking-wide transition-all border cursor-pointer {activeFilter === tab.id
              ? 'border-[#D92323] bg-[#D92323] text-white font-semibold'
              : 'border-white/20 bg-transparent text-neutral-300 hover:border-white/60 hover:text-white'}"
          >
            {tab.label}
          </button>
        {/each}
      </div>

      <!-- 4-Column Portrait Card Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4">
        {#each visibleDestinations as dest, index (dest.id)}
          <button
            type="button"
            onclick={() => (selectedDestination = dest)}
            class="group relative aspect-[3/4] w-full overflow-hidden bg-neutral-900 text-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D92323]"
          >
            <img
              src={dest.image}
              alt={dest.name}
              class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            <div
              class="absolute inset-0 transition-opacity duration-300"
              style="background: linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.1) 35%, rgba(0,0,0,0.9) 100%);"
            ></div>

            <!-- Subtle Top Category Pill -->
            <div class="absolute top-3 left-3">
              <span class="px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold bg-black/65 backdrop-blur-xs text-white/90 border border-white/15">
                {dest.categoryLabel}
              </span>
            </div>

            <div class="absolute inset-x-0 bottom-5 px-4 flex flex-col items-center">
              <span class="font-display font-bold text-xl md:text-2xl text-white tracking-tight">
                {activeFilter === 'semua' ? `${index + 1}${index === 0 ? 'st' : index === 1 ? 'nd' : index === 2 ? 'rd' : 'th'} place` : dest.rank}
              </span>
              <span class="text-[11px] md:text-xs text-neutral-200 mt-1 font-medium group-hover:text-white transition-colors">
                {dest.name}
              </span>
              <span class="text-[10px] text-neutral-400 mt-0.5">
                {dest.region}
              </span>
            </div>
          </button>
        {/each}
      </div>

      <!-- Split Thin Horizontal Divider -->
      <div class="mt-16 md:mt-20 grid grid-cols-2 gap-16 md:gap-32 max-w-[960px] mx-auto">
        <div class="h-[1px] bg-white/60"></div>
        <div class="h-[1px] bg-white/60"></div>
      </div>
    </div>
  </section>

  <!-- BOTTOM SECTION: FEATURE / VIDEO SHOWCASE -->
  <section class="relative w-full min-h-[75vh] flex flex-col justify-between overflow-hidden bg-black">
    <!-- Full-Bleed Atmospheric Highlands Background -->
    <img
      src="/images/showcase-highlands.jpg"
      alt="Dataran Tinggi Rancabali Jawa Barat"
      class="absolute inset-0 w-full h-full object-cover object-center opacity-70"
      loading="lazy"
    />
    <div
      class="absolute inset-0 pointer-events-none"
      style="background: linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.48) 35%, rgba(0,0,0,0.65) 75%, #000000 100%);"
    ></div>

    <div class="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-12 py-16 md:py-24 flex-1 flex flex-col justify-between">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        <!-- Left Column: Stacked Headline, Play CTA, Description -->
        <div class="lg:col-span-5">
          <h2 class="font-display font-extrabold uppercase tracking-[-0.02em] leading-[1.02] text-3xl sm:text-4xl md:text-[2.75rem] text-white mb-7">
            <span class="block">JELAJAH DAN</span>
            <span class="block">NIKMATI</span>
            <span class="block">LIBURANMU</span>
          </h2>

          <button
            type="button"
            onclick={() =>
              openShowcase(
                '/images/card-dcastello-pin.png',
                "Florawisata D'Castello Ciater — Destinasi Keluarga Unggulan"
              )}
            class="inline-flex items-center gap-3 text-xs md:text-sm font-medium text-white hover:text-[#D92323] transition-colors mb-7 cursor-pointer group"
          >
            <span class="w-8 h-8 rounded-full border border-white/80 group-hover:border-[#D92323] flex items-center justify-center transition-colors">
              <Play class="w-3.5 h-3.5 fill-current ml-0.5" />
            </span>
            <span>pilih liburan serumu</span>
          </button>

          <p class="text-[11px] md:text-xs leading-[1.7] text-neutral-300 max-w-[360px]">
            Mulai dari serunya wahana keluarga di D'Castello Subang dan Lembang, staycation tenang
            di hotel serta villa tebing Bandung, bersantap di saung bambu hingga kapal pinisi
            Ciwidey, sampai pesona kawah dan pantai selatan Jawa Barat.
          </p>
        </div>

        <!-- Bottom-Right Media Thumbnail Cards -->
        <div class="lg:col-span-7 flex flex-col items-end justify-end">
          <div class="grid grid-cols-2 gap-4 w-full max-w-[540px]">
            <!-- Left Video Thumbnail -->
            <button
              type="button"
              onclick={() =>
                openShowcase(
                  '/images/card-padma-real.jpg',
                  'Padma Hotel & Villa Tropis Pegunungan Bandung'
                )}
              class="group relative aspect-[16/10] overflow-hidden bg-neutral-900 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D92323]"
            >
              <img
                src="/images/card-padma-real.jpg"
                alt="Padma Hotel Bandung"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                <span class="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center bg-black/30 group-hover:bg-[#D92323] group-hover:border-[#D92323] transition-colors">
                  <Play class="w-4 h-4 fill-white text-white ml-0.5" />
                </span>
              </div>
            </button>

            <!-- Right Photo Thumbnail -->
            <button
              type="button"
              onclick={() =>
                openShowcase(
                  '/images/card-kampung-daun-real.jpg',
                  'Kampung Daun & Kuliner Lembah Lembang'
                )}
              class="group relative aspect-[16/10] overflow-hidden bg-neutral-900 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D92323]"
            >
              <img
                src="/images/card-kampung-daun-real.jpg"
                alt="Kampung Daun Culture Gallery Lembang"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
            </button>
          </div>

          <!-- Minimal Attribution Footer -->
          <div class="mt-6 text-right">
            <span class="text-[11px] text-neutral-400 tracking-wide">
              visitjawabarat.id · keluarga, villa, kuliner &amp; alam pasundan
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>

<!-- DESTINATION DETAIL MODAL -->
{#if selectedDestination}
  <div
    class="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
    onclick={() => (selectedDestination = null)}
    role="dialog"
    aria-modal="true"
  >
    <div
      class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0B0B0B] border border-white/15 grid grid-cols-1 md:grid-cols-2"
      onclick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onclick={() => (selectedDestination = null)}
        class="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/70 text-white hover:bg-[#D92323] flex items-center justify-center transition-colors cursor-pointer"
        aria-label="Tutup detail"
      >
        <X class="w-4 h-4" />
      </button>

      <div class="aspect-[16/10] md:aspect-auto md:h-full bg-neutral-900">
        <img
          src={selectedDestination.image}
          alt={selectedDestination.name}
          class="w-full h-full object-cover"
        />
      </div>

      <div class="p-6 md:p-8 flex flex-col justify-between">
        <div>
          <span class="inline-block text-[11px] font-display font-bold uppercase tracking-widest text-[#D92323] mb-2">
            {selectedDestination.categoryLabel} · {selectedDestination.rank}
          </span>
          <h3 class="font-display font-bold text-2xl text-white mb-3">
            {selectedDestination.name}
          </h3>
          <div class="flex flex-col gap-2 text-xs text-neutral-300 mb-5">
            <span class="inline-flex items-start gap-2">
              <MapPin class="w-3.5 h-3.5 text-[#D92323] shrink-0 mt-0.5" />
              <span>{selectedDestination.region}</span>
            </span>
            <span class="inline-flex items-start gap-2">
              <Tag class="w-3.5 h-3.5 text-[#D92323] shrink-0 mt-0.5" />
              <span>{selectedDestination.highlightMeta}</span>
            </span>
            <span class="inline-flex items-start gap-2">
              <Clock class="w-3.5 h-3.5 text-[#D92323] shrink-0 mt-0.5" />
              <span>{selectedDestination.bestTimeOrPrice}</span>
            </span>
            <span class="inline-flex items-start gap-2">
              <Sparkles class="w-3.5 h-3.5 text-[#D92323] shrink-0 mt-0.5" />
              <span class="text-neutral-400">{selectedDestination.facilities}</span>
            </span>
          </div>
          <p class="text-xs md:text-sm leading-relaxed text-neutral-300">
            {selectedDestination.description}
          </p>
        </div>

        <button
          type="button"
          onclick={() => (selectedDestination = null)}
          class="mt-6 w-full py-2.5 bg-[#D92323] hover:bg-[#b81c1c] text-white text-xs font-display font-bold uppercase tracking-wider transition-colors cursor-pointer"
        >
          Tutup
        </button>
      </div>
    </div>
  </div>
{/if}

<!-- SHOWCASE / HIGHLIGHT MODAL -->
{#if showShowcaseModal}
  <div
    class="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
    onclick={() => (showShowcaseModal = false)}
    role="dialog"
    aria-modal="true"
  >
    <div
      class="relative w-full max-w-3xl bg-[#0B0B0B] border border-white/15 overflow-hidden"
      onclick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onclick={() => (showShowcaseModal = false)}
        class="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/70 text-white hover:bg-[#D92323] flex items-center justify-center transition-colors cursor-pointer"
        aria-label="Tutup galeri"
      >
        <X class="w-4 h-4" />
      </button>

      <div class="aspect-video w-full bg-black">
        <img
          src={showcaseActiveImage}
          alt={showcaseTitle}
          class="w-full h-full object-cover"
        />
      </div>

      <div class="p-5 flex items-center justify-between gap-4">
        <div>
          <p class="text-[11px] uppercase tracking-widest text-[#D92323] font-display font-bold">
            Jawa Barat Visual Showcase
          </p>
          <p class="text-sm font-medium text-white mt-0.5">{showcaseTitle}</p>
        </div>
        <button
          type="button"
          onclick={() => (showShowcaseModal = false)}
          class="px-4 py-2 border border-white/25 hover:border-white text-xs text-white transition-colors cursor-pointer"
        >
          Tutup
        </button>
      </div>
    </div>
  </div>
{/if}
