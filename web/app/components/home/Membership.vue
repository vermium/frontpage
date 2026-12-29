<template>
  <section aria-labelledby="membership" class="pt-12 pb-10 md:pb-12 lg:pt-18 lg:pb-16">
    <UContainer>
      <div class="grid rounded-xl border border-default bg-muted lg:grid-cols-2">
        <div class="flex flex-col p-5 sm:p-8 lg:p-10">
          <h2 id="membership" class="relative flex h-12 items-baseline gap-2 text-highlighted">
            <span class="sr-only">{{ $t("membership.title") }}</span>
            <span class="text-[2.25rem] leading-12 font-semibold tracking-[-0.025em] whitespace-nowrap tabular-nums min-[24rem]:text-[2.75rem]">{{ $t("membership.price") }}</span>
            <span class="type-lead whitespace-nowrap text-muted">{{ $t("membership.period") }}</span>
          </h2>
          <div class="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <p class="type-small text-muted">
              {{ $t("membership.terms") }}
            </p>
            <AppPaymentMethods />
          </div>
          <ul class="mt-5 mb-6 divide-y divide-default border-t border-default">
            <li v-for="item in rights" :key="item.icon" class="flex min-h-12 items-center gap-3 py-2 text-balance text-default">
              <UIcon class="size-5 shrink-0 text-muted" :name="item.icon" />
              {{ keepHyphens(item.label) }}
            </li>
          </ul>
          <UButton block class="mt-auto" size="xl" :label="$t('hero.btn_join')" :to="localePath('/join')" />
        </div>

        <div class="flex flex-col border-t border-default p-5 sm:p-8 lg:border-t-0 lg:border-l lg:p-10">
          <h2 class="type-group flex h-12 items-center text-highlighted">
            {{ $t("membership.resources") }}
          </h2>
          <p class="type-small mt-2 text-muted">
            {{ $t("membership.resources_note") }}
          </p>
          <ul class="mt-5 divide-y divide-default border-t border-default">
            <li v-for="item in resources" :key="item.icon" class="flex min-h-12 items-center gap-3 py-2 text-default">
              <UIcon class="size-5 shrink-0 text-muted" :name="item.icon" />
              {{ item.label }}
            </li>
            <li v-if="hasMore">
              <a class="flex min-h-12 items-center text-link hover:text-(--ui-primary-hover)" href="#services">{{ $t("membership.all") }}</a>
            </li>
          </ul>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const rights = computed(() => [
  { icon: "i-ph-hand-heart", label: $t("membership.rights.purpose") },
  { icon: "i-ph-users-three", label: $t("membership.rights.activities") },
  { icon: "i-ph-check-square", label: $t("membership.rights.vote") },
  { icon: "i-ph-identification-badge", label: $t("membership.rights.board") },
])

const hasMore = services.length > 4
const listed = services.slice(0, hasMore ? 3 : 4)

const resources = computed(() => [
  { icon: "i-ph-hard-drives", label: $t("membership.vm") },
  ...listed.map(({ key, icon }) => ({ icon, label: $t(`services.${key}_title`) })),
  { icon: "i-ph-fingerprint", label: $t("membership.yubikey") },
])
</script>
