<template>
  <div>
    <AppPageHeader :description="$t('timeline.intro')" :title="$t('timeline.title')" />

    <AppPageBody>
      <div class="relative">
        <div aria-hidden="true" class="absolute inset-y-9 left-5 w-px -translate-x-1/2 bg-(--ui-border-accented) lg:left-1/2" />

        <details
          v-for="(group, index) in years"
          :id="`year-${group.year}`"
          :key="group.year"
          class="group relative scroll-mt-[calc(var(--ui-header-height)+1.5rem)]"
          data-allow-mismatch="attribute"
          :open="index < 2"
        >
          <summary class="group/year relative grid min-h-18 list-none content-center rounded-lg ps-14 lg:grid-cols-2 lg:items-center lg:gap-x-24 lg:ps-0 [&::-webkit-details-marker]:hidden">
            <span class="absolute top-1/2 left-0 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-inverted text-inverted lg:left-1/2 lg:-translate-x-1/2">
              <UIcon class="size-5 group-open:rotate-180" name="i-ph-caret-down" />
            </span>
            <h2 class="type-group text-highlighted lg:text-end">
              {{ group.year }}
            </h2>
            <p class="type-small text-toned underline-offset-3 group-hover/year:underline">
              {{ $t("timeline.count", group.items.length) }}
            </p>
          </summary>

          <ol class="space-y-8 pt-6 pb-10 lg:pt-8 lg:pb-12">
            <li
              v-for="item in group.items"
              :id="item.id"
              :key="item.id"
              class="relative grid scroll-mt-[calc(var(--ui-header-height)+1.5rem)] gap-y-3 ps-14 sm:max-lg:grid-cols-[minmax(0,1fr)_12rem] sm:max-lg:gap-x-6 lg:grid-cols-2 lg:items-center lg:gap-x-24 lg:ps-0"
            >
              <span class="absolute top-0 left-0 flex size-10 items-center justify-center rounded-full border border-accented bg-default text-toned lg:top-1/2 lg:left-1/2 lg:-translate-1/2">
                <UIcon class="size-5" :name="item.icon" />
              </span>

              <div class="max-lg:flex max-lg:min-h-10 max-lg:flex-col max-lg:justify-center max-lg:self-start" :class="item.end ? 'lg:order-last' : 'lg:text-end'">
                <h3 class="type-item text-balance text-highlighted" :lang="item.language">
                  {{ keepHyphens(item.text) }}
                </h3>
                <p class="type-small mt-1 text-muted">
                  <time class="tabular-nums" :datetime="item.date">{{ formatDate(item.date) }}</time><template v-if="item.seat">, {{ $t("timeline.seat", { town: item.seat }) }}</template>
                </p>
                <ULink
                  v-if="item.to"
                  :aria-label="`${item.label}: ${item.text}`"
                  class="type-small inline-flex min-h-11 items-center self-start font-medium text-link"
                  raw
                  :to="item.to"
                >
                  {{ item.label }}
                </ULink>
              </div>

              <BlogCover v-if="item.image" class="max-w-48 max-sm:hidden" :class="{ 'lg:justify-self-end': item.end }" :subject="item.image" />
              <div v-else class="max-lg:hidden" />
            </li>
          </ol>
        </details>
      </div>
    </AppPageBody>
  </div>
</template>

<script setup lang="ts">
type TimelineItem = {
  id: string
  date: string
  text: string
  language?: string
  icon: string
  seat?: string
  image?: string
  to?: string
  label?: string
}

const { locale, localeProperties, defaultLocale } = useI18n()
const localePath = useLocalePath()
const { foreignLanguage } = useLanguages()
const route = useRoute()
const title = computed(() => $t("pages.timeline.title"))
const description = computed(() => $t("pages.timeline.description"))

usePageSeo({ title, description, cover: "i-ph-clock-counter-clockwise-fill" })

const { data: posts } = await useAsyncData(
  () => `timeline-${locale.value}`,
  async () => pickTranslations(
    await queryCollection("blog")
      .where("timeline", "IS NOT NULL")
      .select("slug", "locale", "date", "timeline", "cover")
      .all(),
    [locale.value, defaultLocale],
  ),
)

const milestones = computed<TimelineItem[]>(() => [
  {
    id: "founded",
    date: "2025-02-08",
    text: $t("timeline.event1"),
    icon: "i-ph-flag",
    image: "2025",
    seat: "Eslöv",
  },
  {
    id: "org-application",
    date: "2025-02-17",
    text: $t("timeline.event2"),
    icon: "i-ph-paper-plane-tilt",
  },
  {
    id: "registered",
    date: "2025-03-21",
    text: $t("timeline.registered"),
    icon: "i-ph-seal-check",
    image: "i-ph-seal-check-fill",
  },
  {
    id: "phone",
    date: "2025-07-01",
    text: $t("timeline.event4"),
    icon: "i-ph-phone",
  },
  {
    id: "members",
    date: "2025-10-27",
    text: $t("timeline.members"),
    icon: "i-ph-user-plus",
    image: "i-ph-identification-card-fill",
  },
  {
    id: "statutes-2025-11-10",
    date: "2025-11-10",
    text: $t("timeline.statutes_extraordinary"),
    icon: "i-ph-file-text",
    seat: "Eslöv",
  },
  {
    id: "statutes-2026-03-14",
    date: "2026-03-14",
    text: $t("timeline.statutes_annual"),
    icon: "i-ph-file-text",
    seat: "Västerås",
  },
  {
    id: "asn",
    date: "2026-03-27",
    text: $t("timeline.asn"),
    icon: "i-ph-tree-structure",
  },
  {
    id: "glitched",
    date: "2026-06-12",
    text: $t("timeline.glitched"),
    icon: "i-ph-cube",
    image: "i-ph-game-controller-fill",
  },
  {
    id: "statutes-2026-09-07",
    date: "2026-09-07",
    text: $t("timeline.statutes_extraordinary"),
    icon: "i-ph-file-text",
    seat: "Lund",
    to: localePath("/statutes"),
    label: $t("timeline.statutes"),
  },
  {
    id: "website",
    date: "2026-12-29",
    text: $t("timeline.website"),
    icon: "i-ph-globe",
    image: "i-ph-browser-fill",
  },
])

const years = computed(() => {
  const items: TimelineItem[] = (posts.value ?? []).map(post => ({
    id: post.slug,
    date: post.date,
    text: post.timeline ?? "",
    language: foreignLanguage(post.locale),
    icon: "i-ph-newspaper",
    image: post.cover,
    to: localePath(`/blog/${post.slug}`),
    label: $t("timeline.post"),
  }))

  let end = false
  let pictureEnd = false
  const groups: { year: string, items: (TimelineItem & { end: boolean })[] }[] = []

  for (const item of [...milestones.value, ...items].sort((a, b) => b.date.localeCompare(a.date))) {
    const year = item.date.slice(0, 4)
    if (groups.at(-1)?.year !== year) {
      groups.push({ year, items: [] })
    }

    end = item.image ? !pictureEnd : !end
    pictureEnd = item.image ? end : pictureEnd
    groups.at(-1)!.items.push({ ...item, end })
  }

  return groups
})

function formatDate(date: string) {
  return new Intl.DateTimeFormat(localeProperties.value.language, { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(date))
}

function openTarget() {
  const details = document.getElementById(route.hash.slice(1))?.closest("details")
  if (details) {
    details.open = true
  }
}

onMounted(openTarget)
watch(() => route.hash, openTarget)
</script>
