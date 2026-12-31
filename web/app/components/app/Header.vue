<template>
  <UHeader
    :title="'Zyner'"
    :to="localePath('/')"
    toggle-side="right"
    :ui="{
      root: 'bg-default backdrop-blur-none',
      title: 'items-center gap-2.5 font-semibold',
      right: 'gap-2',
      toggle: 'size-11 -me-3',
      header: 'px-5 sm:px-6',
      body: 'px-5 py-4 sm:px-6',
    }"
  >
    <template #title>
      <AppLogo class="size-8" />
      <span class="max-[359px]:sr-only">Zyner</span>
    </template>

    <nav :aria-label="$t('nav.main')">
      <ul class="flex items-center gap-8">
        <li>
          <UDropdownMenu
            :content="{ align: 'start' }"
            :external-icon="false"
            :items="serviceItems"
            :modal="false"
            :ui="{ content: 'min-w-64', item: 'items-center gap-3 px-2.5 py-2', itemDescription: 'text-toned' }"
          >
            <template #default="{ open }">
              <button
                :aria-expanded="open"
                class="type-small flex h-10 items-center gap-1 text-toned hover:text-highlighted"
                type="button"
              >
                {{ $t("nav.services") }}
                <UIcon class="size-4 transition-transform duration-200" :class="open ? 'rotate-180' : undefined" name="i-ph-caret-down" />
              </button>
            </template>
          </UDropdownMenu>
        </li>
        <li v-for="item in items" :key="item.to">
          <ULink
            :aria-current="item.active ? 'page' : undefined"
            class="type-small flex h-10 items-center"
            :class="item.active ? 'text-primary' : 'text-toned hover:text-highlighted'"
            raw
            :to="item.to"
          >
            {{ item.label }}
          </ULink>
        </li>
      </ul>
    </nav>

    <template #right>
      <UDropdownMenu
        :content="{ align: 'end' }"
        :external-icon="false"
        :ui="{ content: 'min-w-52', label: 'px-2.5 py-2', item: 'min-h-10 items-center gap-3 px-2.5 text-[0.9375rem]' }"
        :items="settingsItems"
        :modal="false"
      >
        <UButton
          :aria-label="$t('nav.settings')"
          class="size-10 max-lg:hidden"
          color="neutral"
          icon="i-ph-gear-six"
          variant="ghost"
        />

        <template #item-leading="{ item }">
          <UIcon v-if="'icon' in item" class="size-5 shrink-0" :name="item.icon" />
        </template>
      </UDropdownMenu>
      <UButton class="h-10 px-4 py-0 text-[0.9375rem] leading-10 lg:w-42" :label="$t('nav.join')" :to="localePath('/join')" />
    </template>

    <template #body>
      <nav :aria-label="$t('nav.main')">
        <ul class="divide-y divide-default border-b border-default">
          <li>
            <ULink
              :aria-current="home.active ? 'page' : undefined"
              class="flex h-12 items-center text-[1.0625rem]"
              :class="home.active ? 'text-primary' : 'text-highlighted'"
              raw
              :to="home.to"
            >
              {{ home.label }}
            </ULink>
          </li>
          <li>
            <details class="group">
              <summary class="flex h-12 cursor-default list-none items-center justify-between text-[1.0625rem] text-highlighted [&::-webkit-details-marker]:hidden">
                {{ $t("nav.services") }}
                <UIcon class="size-5 transition-transform duration-200 group-open:rotate-180" name="i-ph-caret-down" />
              </summary>
              <ul class="pb-3">
                <li v-for="service in services" :key="service.host">
                  <ULink
                    class="flex items-center gap-3 py-2 text-highlighted"
                    raw
                    rel="noopener noreferrer"
                    target="_blank"
                    :to="`https://${service.host}`"
                  >
                    <UIcon class="size-5 shrink-0 text-muted" :name="service.icon" />
                    <span class="min-w-0">
                      <span class="block">{{ $t(`services.${service.key}_title`) }}</span>
                      <span class="type-small block text-toned">{{ service.host }}<span class="sr-only"> {{ $t("join.new_tab") }}</span></span>
                    </span>
                  </ULink>
                </li>
              </ul>
            </details>
          </li>
          <li v-for="item in items" :key="item.to">
            <ULink
              :aria-current="item.active ? 'page' : undefined"
              class="flex h-12 items-center text-[1.0625rem]"
              :class="item.active ? 'text-primary' : 'text-highlighted'"
              raw
              :to="item.to"
            >
              {{ item.label }}
            </ULink>
          </li>
        </ul>
      </nav>

      <div class="mt-8 space-y-6">
        <div aria-labelledby="menu-language" role="group">
          <p id="menu-language" class="type-small font-semibold text-highlighted">
            {{ $t("nav.language") }}
          </p>
          <div class="mt-2 grid grid-cols-2 gap-2">
            <UButton
              v-for="item in locales"
              :key="item.code"
              :aria-pressed="locale === item.code"
              class="h-11"
              :color="locale === item.code ? 'primary' : 'neutral'"
              :label="item.name"
              variant="soft"
              @click="changeLocale(item.code)"
            />
          </div>
        </div>
        <div aria-labelledby="menu-theme" role="group">
          <p id="menu-theme" class="type-small font-semibold text-highlighted">
            {{ $t("nav.theme") }}
          </p>
          <div class="mt-2 grid grid-cols-3 gap-2">
            <UButton
              v-for="theme in themes"
              :key="theme.value"
              :aria-pressed="colorMode.preference === theme.value"
              class="h-11 px-2"
              :color="colorMode.preference === theme.value ? 'primary' : 'neutral'"
              :label="$t(theme.label)"
              variant="soft"
              @click="colorMode.preference = theme.value"
            />
          </div>
        </div>
      </div>
    </template>
  </UHeader>
</template>

<script setup lang="ts">
const route = useRoute()
const { locale, locales, defaultLocale, setLocaleCookie } = useI18n()
const localePath = useLocalePath()
const colorMode = useColorMode()

const themes = [
  { label: "nav.theme_system", icon: "i-ph-monitor", value: "system" },
  { label: "nav.theme_light", icon: "i-ph-sun", value: "light" },
  { label: "nav.theme_dark", icon: "i-ph-moon", value: "dark" },
] as const

function changeLocale(code: string) {
  if (!route.name) {
    setLocaleCookie(code as typeof locale.value)
    const prefix = new RegExp(`^/(${locales.value.map(item => item.code).join("|")})(?=[/?#]|$)`)
    const rest = route.fullPath.replace(prefix, "").replace(/^\/+/, "")
    void navigateTo(`${code === defaultLocale ? "" : `/${code}`}/${rest}`, { external: true })
    return
  }

  void navigateTo(localePath({
    name: String(route.name),
    params: route.params,
    query: route.query,
    hash: route.hash,
  }, code as typeof locale.value))
}

const settingsItems = computed(() => [
  { type: "label" as const, label: $t("nav.language") },
  ...locales.value.map(item => ({
    label: item.name,
    icon: `i-twemoji:flag-${item.flag}`,
    type: "checkbox" as const,
    checked: locale.value === item.code,
    onSelect: (event: Event) => event.preventDefault(),
    onUpdateChecked: () => changeLocale(item.code),
  })),
  { type: "separator" as const },
  { type: "label" as const, label: $t("nav.theme") },
  ...themes.map(theme => ({
    label: $t(theme.label),
    icon: theme.icon,
    type: "checkbox" as const,
    checked: colorMode.preference === theme.value,
    onSelect: (event: Event) => event.preventDefault(),
    onUpdateChecked: () => {
      colorMode.preference = theme.value
    },
  })),
])

function isActive(section: string) {
  return new RegExp(`^${section}(-|_|$)`).test(String(route.name ?? ""))
}

const serviceItems = computed(() => services.map(service => ({
  label: $t(`services.${service.key}_title`),
  description: service.host,
  icon: service.icon,
  to: `https://${service.host}`,
  target: "_blank",
  rel: "noopener noreferrer",
})))

const items = computed(() => {
  const blog = localePath("/blog")

  return [
    { label: $t("nav.timeline"), to: localePath("/timeline"), active: isActive("timeline") },
    { label: $t("nav.blog"), to: blog, active: isActive("blog") },
    { label: $t("nav.about"), to: localePath("/statutes"), active: isActive("statutes") },
    { label: $t("nav.help"), to: localePath("/help"), active: isActive("help") },
  ]
})

const home = computed(() => ({
  label: $t("nav.home"),
  to: localePath("/"),
  active: isActive("index"),
}))
</script>
