<script setup>
import TablesPaginationFooter from './TablesPaginationFooter.vue';
import IconMoreHorizontal from './IconMoreHorizontal.vue';
import IconDownload from './IconDownload.vue';
import SearchInput from './SearchInput.vue';
import IconChevronRight from './IconChevronRight.vue';
const imgChatGptImageSep212026073529Pm1 = import.meta.env.BASE_URL + 'assets/3b26a41b-65d0-48f2-87ec-6e62b9879583.png';
const imgGlyph3 = import.meta.env.BASE_URL + 'assets/cfff55c0-b1b8-49ec-9b30-88bb39f4a6c6.svg';
const imgUnreadNotifications = import.meta.env.BASE_URL + 'assets/e381c2a7-01ea-42a7-91dc-3ae9e4f3ba87.svg';
const imgGlyph4 = import.meta.env.BASE_URL + 'assets/bdaf99fa-f64e-4c23-a7ea-af483b7e2729.svg';
const imgGlyph5 = import.meta.env.BASE_URL + 'assets/f8a8ca6b-0657-46e6-a103-3f6ddee677d4.svg';
const imgGlyph6 = import.meta.env.BASE_URL + 'assets/3f67110a-a1ce-433b-b7e0-34d3a68702da.svg';
const imgChevronDown = import.meta.env.BASE_URL + 'assets/76bd4136-aec5-45a4-9742-5701f187963d.svg';
const imgIconGrid = import.meta.env.BASE_URL + 'assets/10d8104a-51d8-4424-8fc5-4bf308b56f87.svg';
const imgGlyph7 = import.meta.env.BASE_URL + 'assets/b962246c-6028-4d21-9283-4c9f34b4ef28.svg';
const imgGlyph8 = import.meta.env.BASE_URL + 'assets/de1ca3ec-1c8e-4ca3-a492-21ca49ec8806.svg';
const imgGlyph9 = import.meta.env.BASE_URL + 'assets/b2fc70af-1d88-47b7-83be-8f2de41b0f82.svg';
const imgGlyph10 = import.meta.env.BASE_URL + 'assets/96555aad-dd48-469e-8ca8-98ef8a29ca16.svg';
const imgGlyph11 = import.meta.env.BASE_URL + 'assets/366d14f3-3242-4e82-8c64-3e5e7cf8f021.svg';
const imgGlyph12 = import.meta.env.BASE_URL + 'assets/42c8b3c8-3a98-4358-a4db-b743e72d7417.svg';
const imgVector1 = import.meta.env.BASE_URL + 'assets/205c5bac-5974-4ad1-a391-34dd2c588a92.svg';
const imgGlyph13 = import.meta.env.BASE_URL + 'assets/83966c7a-c043-44b1-bc62-d45391c50012.svg';
const imgGlyph14 = import.meta.env.BASE_URL + 'assets/50f5728d-c361-4454-9991-217d2d237f96.svg';
const imgIcon2 = import.meta.env.BASE_URL + 'assets/7dd05e50-9f78-4355-9c87-1946dae01002.svg';
const imgFrame2 = import.meta.env.BASE_URL + 'assets/4106ac53-f6ef-4e3d-a500-5e2f0f3d54a7.svg';
const imgGlyph15 = import.meta.env.BASE_URL + 'assets/9a2c0e24-1f5f-4b43-8e08-9ec811111fb7.svg';
const imgGlyph16 = import.meta.env.BASE_URL + 'assets/eb211e77-c1b8-48a5-9b8b-8d9aa58c20b9.svg';
const imgGlyph17 = import.meta.env.BASE_URL + 'assets/1759b701-43a8-4065-b49d-ca9565403d33.svg';
const imgGlyph18 = import.meta.env.BASE_URL + 'assets/966cae5a-cdeb-4f83-92dc-a7797ebf781b.svg';
const imgGlyph19 = import.meta.env.BASE_URL + 'assets/c43d2908-0821-4437-a030-b291398a1cf1.svg';
const imgGlyph20 = import.meta.env.BASE_URL + 'assets/d689c07e-e781-460f-bfc6-3636560ab6cf.svg';
const imgGlyph21 = import.meta.env.BASE_URL + 'assets/df923b37-981e-4062-848b-b274790f9d31.svg';
</script>

<template>
  <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full" data-node-id="297:1594" data-name="Files">
    <div class="bg-[var(--surface-primary,white)] content-stretch flex h-[80px] items-center justify-between px-[var(--spacing-32,32px)] py-[var(--spacing-16,16px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-full" data-node-id="297:1595" data-name="Dashboard Navbar">
      <div class="h-[55.194px] relative shrink-0 w-[145px]" data-node-id="I297:1595;65:1057" data-name="ChatGPT Image Sep 21, 2026, 07_35_29 PM 1">
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" class="absolute h-[245.2%] left-[-20.65%] max-w-none top-[-70.62%] w-[140%]" :src="imgChatGptImageSep212026073529Pm1" />
        </div>
      </div>
      <div class="content-stretch flex gap-[var(--spacing-24,24px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I297:1595;61:867" data-name="Right / Utilities &amp; profile">
        <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I297:1595;61:868" data-name="Notifications &amp; messages">
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I297:1595;61:869" data-name="Notifications">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I297:1595;61:870" data-name="Notifications button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I297:1595;61:870;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1595;61:870;18:33;51:773" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph3" />
                </div>
              </div>
            </div>
            <div class="absolute left-[28px] size-[8px] top-[4px]" data-node-id="I297:1595;61:876" data-name="Unread notifications">
              <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgUnreadNotifications" />
            </div>
          </div>
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I297:1595;61:877" data-name="Messages">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I297:1595;61:878" data-name="Messages button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I297:1595;61:878;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1595;61:878;18:33;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph4" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex gap-[var(--spacing-4,4px)] items-center p-[var(--spacing-4,4px)] relative rounded-[var(--radius-full,9999px)] shrink-0" data-node-id="I297:1595;61:884" data-name="Appearance">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I297:1595;61:885" data-name="Use Light mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I297:1595;61:885;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1595;61:885;18:15;51:1074" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph5" />
              </div>
            </div>
          </div>
          <button class="content-stretch cursor-pointer flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I297:1595;61:898" data-name="Use Dark mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I297:1595;61:898;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1595;61:898;18:15;51:1087" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph6" />
              </div>
            </div>
          </button>
        </div>
        <div class="bg-[var(--border-subtle,#e2e8f0)] h-[32px] relative shrink-0 w-px" data-node-id="I297:1595;61:903" data-name="Utility divider" />
        <div class="content-stretch flex gap-[var(--spacing-12,12px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I297:1595;61:904" data-name="User profile">
          <div class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[40px]" data-node-id="I297:1595;61:905" data-name="Profile avatar">
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-brand,#533cd6)] whitespace-nowrap" data-node-id="I297:1595;61:905;18:308">AM</p>
          </div>
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start not-italic p-[var(--spacing-0,0px)] relative shrink-0 whitespace-nowrap" data-node-id="I297:1595;61:907" data-name="Profile details">
            <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I297:1595;61:908">Alex Morgan</p>
            <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I297:1595;61:909">Workspace admin</p>
          </div>
          <div class="relative shrink-0 size-[16px]" data-node-id="I297:1595;61:910" data-name="ChevronDown">
            <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgChevronDown" />
          </div>
        </div>
      </div>
    </div>
    <div class="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="297:1638" data-name="Workspace">
      <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col h-[856px] items-start justify-between p-[var(--spacing-24,24px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-[239px]" data-node-id="297:1639" data-name="Flowly / Dashboard Sidebar">
        <div class="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="I297:1639;76:1934">
          <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-tertiary,#64748b)] tracking-[0.1px] whitespace-nowrap" data-node-id="I297:1639;78:1085">WORKSPACE</p>
          <div class="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative shrink-0 w-full" data-node-id="I297:1639;78:1086" data-name="Navigation links">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I297:1639;78:1087" data-name="Dashboard">
              <div class="relative shrink-0 size-[24px]" data-node-id="I297:1639;78:1087;20:137" data-name="Icon/Grid">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIconGrid" />
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1639;78:1087;20:139">Dashboard</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I297:1639;78:1092" data-name="Clients">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1639;78:1092;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1639;78:1092;20:137;51:791" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph7" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1639;78:1092;20:139">Clients</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I297:1639;78:1101" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1639;78:1101;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1639;78:1101;20:137;51:875" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph8" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1639;78:1101;20:139">Projects</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I297:1639;221:771" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1639;221:771;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1639;221:771;20:137;51:835" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph9" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1639;221:771;20:139">Calendar</p>
            </div>
            <div class="bg-[var(--action-primary,#6a59f8)] content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I297:1639;78:1119" data-name="Files">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1639;78:1119;20:149" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1639;78:1119;20:149;51:880" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph10" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--base-white,white)] whitespace-nowrap" data-node-id="I297:1639;78:1119;20:151">Files</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I297:1639;78:1129" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1639;78:1129;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1639;78:1129;20:137;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph11" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1639;78:1129;20:139">Messages</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I297:1639;78:1135" data-name="Invoices">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1639;78:1135;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1639;78:1135;20:137;51:1033" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph12" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1639;78:1135;20:139">Invoices</p>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col gap-[24px] h-[274px] items-start justify-end relative shrink-0 w-full" data-node-id="I297:1639;76:2047">
          <div class="h-0 relative shrink-0 w-full" data-node-id="I297:1639;76:1932">
            <div class="absolute inset-[-0.5px_-0.26%]">
              <img alt="" class="block max-w-none size-full" :src="imgVector1" />
            </div>
          </div>
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I297:1639;76:2032">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I297:1639;76:1986" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1639;76:1986;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1639;76:1986;20:137;51:829" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph13" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1639;76:1986;20:139">Settings</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I297:1639;76:2012" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1639;76:2012;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1639;76:2012;20:137;51:1026" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph14" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1639;76:2012;20:139">Help and support</p>
            </div>
          </div>
          <div class="bg-[#0f172b] content-stretch flex flex-col items-start p-[var(--spacing-16,16px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I297:1639;222:4300" data-name="Container">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center relative shrink-0 w-[175.082px]" data-node-id="I297:1639;222:4301" data-name="Container">
              <div class="relative shrink-0 size-[15.988px]" data-node-id="I297:1639;222:4302" data-name="Icon">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIcon2" />
              </div>
              <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I297:1639;222:4305" data-name="Text">
                <p class="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[var(--typography-caption-line-height,16px)] relative shrink-0 text-[color:var(--primary-300,#baadff)] text-[length:var(--typography-label-small-size,12px)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="I297:1639;222:4306">Weekly focus</p>
              </div>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I297:1639;222:4307" data-name="Paragraph:margin">
              <p class="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[22.75px] relative shrink-0 text-[color:var(--base-white,white)] text-[length:var(--typography-body-small-size,14px)] tracking-[var(--typography-h6-letter-spacing,0px)] w-full" data-node-id="I297:1639;222:4308">You’ve completed 18 of 24 tasks this week.</p>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I297:1639;222:4309" data-name="Container:margin">
              <div class="bg-[#314158] content-stretch flex flex-col h-[5.986px] items-start overflow-clip relative rounded-[32298400px] shrink-0 w-full" data-node-id="I297:1639;222:4310" data-name="Container">
                <div class="bg-[var(--primary-400,#9685fc)] h-[5.986px] relative rounded-[32298400px] shrink-0 w-[131.3px]" data-node-id="I297:1639;222:4311" data-name="Container" />
              </div>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I297:1639;214:8588">
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I297:1639;214:8590">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I297:1639;214:8591" data-name="Messages">
              <div class="content-stretch flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="I297:1639;214:8591;20:137" data-name="Icons/Actions/sign-out">
                <div class="relative shrink-0 size-[18px]" data-node-id="I297:1639;214:8591;20:137;201:37230">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgFrame2" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--feedback-error,#b91c1c)] whitespace-nowrap" data-node-id="I297:1639;214:8591;20:139">Logout</p>
            </div>
          </div>
        </div>
      </div>
      <div class="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-node-id="297:1724" data-name="Files content">
        <div class="content-stretch flex h-[72px] items-start justify-between relative shrink-0 w-full" data-node-id="297:1725" data-name="Files header">
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="297:1726" data-name="Page title">
            <p class="font-['Inter:Semi_Bold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.6px]" data-node-id="297:1727">Files</p>
            <p class="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#475569)]" data-node-id="297:1728">Find project files and see what you’ve shared with clients.</p>
          </div>
          <div class="bg-[var(--action-primary,#6a59f8)] content-stretch drop-shadow-[0px_10px_7.5px_#ddd6ff,0px_4px_3px_#ddd6ff] flex gap-[var(--spacing-8,8px)] h-[40px] items-center px-[var(--spacing-20,20px)] py-[var(--spacing-0,0px)] relative rounded-[12px] shrink-0" data-node-id="297:1729" data-name="Upload files">
            <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I297:1729;14:6" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1729;14:6;51:889" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph15" />
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-on-action,white)] whitespace-nowrap" data-node-id="I297:1729;14:8">Upload files</p>
          </div>
        </div>
        <div class="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="297:1736" data-name="Project folders">
          <p class="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.2px] whitespace-nowrap" data-node-id="297:1737">Project folders</p>
          <div class="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="297:1738" data-name="Folders">
            <a class="bg-[var(--surface-primary,white)] content-stretch cursor-pointer flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px px-[16px] py-[var(--spacing-16,16px)] relative rounded-[16px]" data-node-id="297:1739" data-name="Medilink Website Redesign">
              <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I297:1739;296:1578" data-name="Folder controls">
                <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[36px]" data-node-id="I297:1739;296:1579" data-name="Icon tile">
                  <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1739;296:1580" data-name="Icon/Folder">
                    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1739;296:1580;51:875" data-name="Glyph">
                      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph16" />
                    </div>
                  </div>
                </div>
                <IconChevronRight class-name="relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-left whitespace-nowrap" data-node-id="I297:1739;296:1585" data-name="Folder identity">
                <p class="font-['Inter:Medium'] font-medium relative shrink-0 text-[color:var(--text-primary,#0f172a)]" data-node-id="I297:1739;296:1586">Medilink Website Redesign</p>
                <p class="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--text-secondary,#475569)]" data-node-id="I297:1739;296:1587">12 files</p>
              </div>
            </a>
            <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px px-[16px] py-[var(--spacing-16,16px)] relative rounded-[16px]" data-node-id="297:1750" data-name="Brand Identity System">
              <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I297:1750;296:1578" data-name="Folder controls">
                <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[36px]" data-node-id="I297:1750;296:1579" data-name="Icon tile">
                  <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1750;296:1580" data-name="Icon/Folder">
                    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1750;296:1580;51:875" data-name="Glyph">
                      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph17" />
                    </div>
                  </div>
                </div>
                <IconChevronRight class-name="relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="I297:1750;296:1585" data-name="Folder identity">
                <p class="font-['Inter:Medium'] font-medium relative shrink-0 text-[color:var(--text-primary,#0f172a)]" data-node-id="I297:1750;296:1586">Brand Identity System</p>
                <p class="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--text-secondary,#475569)]" data-node-id="I297:1750;296:1587">8 files</p>
              </div>
            </div>
            <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px px-[16px] py-[var(--spacing-16,16px)] relative rounded-[16px]" data-node-id="297:1761" data-name="Mobile App UI Design">
              <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I297:1761;296:1578" data-name="Folder controls">
                <div class="bg-[var(--primary-100,#eae6ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[36px]" data-node-id="I297:1761;296:1579" data-name="Icon tile">
                  <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1761;296:1580" data-name="Icon/Folder">
                    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1761;296:1580;51:875" data-name="Glyph">
                      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph16" />
                    </div>
                  </div>
                </div>
                <IconChevronRight class-name="relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="I297:1761;296:1585" data-name="Folder identity">
                <p class="font-['Inter:Medium'] font-medium relative shrink-0 text-[color:var(--text-primary,#0f172a)]" data-node-id="I297:1761;296:1586">Mobile App UI Design</p>
                <p class="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--text-secondary,#475569)]" data-node-id="I297:1761;296:1587">16 files</p>
              </div>
            </div>
            <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px px-[16px] py-[var(--spacing-16,16px)] relative rounded-[16px]" data-node-id="297:1772" data-name="Rejuvera Landing Page">
              <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I297:1772;296:1578" data-name="Folder controls">
                <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[36px]" data-node-id="I297:1772;296:1579" data-name="Icon tile">
                  <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1772;296:1580" data-name="Icon/Folder">
                    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1772;296:1580;51:875" data-name="Glyph">
                      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph18" />
                    </div>
                  </div>
                </div>
                <IconChevronRight class-name="relative shrink-0 size-[24px]" />
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="I297:1772;296:1585" data-name="Folder identity">
                <p class="font-['Inter:Medium'] font-medium relative shrink-0 text-[color:var(--text-primary,#0f172a)]" data-node-id="I297:1772;296:1586">Rejuvera Landing Page</p>
                <p class="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--text-secondary,#475569)]" data-node-id="I297:1772;296:1587">6 files</p>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-full" data-node-id="297:1783" data-name="Recent files">
          <div class="content-stretch flex h-[72px] items-center justify-between overflow-clip px-[var(--spacing-16,16px)] relative shrink-0 w-full" data-node-id="297:1784" data-name="Files toolbar">
            <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="297:1785" data-name="Recent files title">
              <p class="font-['Inter:Semi_Bold'] font-semibold leading-[28px] relative shrink-0 text-[20px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.2px]" data-node-id="297:1786">Recent files</p>
              <p class="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="297:1787">6 files shown</p>
            </div>
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="297:1788" data-name="File filters">
              <SearchInput class-name="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative rounded-[8px] shrink-0 w-[246px]" value="Search files…" />
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[4px] items-center overflow-clip p-[4px] relative rounded-[var(--radius-small,8px)] shrink-0" data-node-id="297:1796" data-name="Access filters">
                <div class="bg-[var(--surface-primary,white)] content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="297:1797" data-name="All files">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="297:1798">All files</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="297:1799" data-name="Shared">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="297:1800">Shared</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="297:1801" data-name="Private">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="297:1802">Private</p>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[16px] h-[42px] items-center overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="297:1803" data-name="Column headings">
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[324px]" data-node-id="297:1804" data-name="File name">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="297:1805">File name</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[244px]" data-node-id="297:1806" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="297:1807">Project</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[170px]" data-node-id="297:1808" data-name="Access">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="297:1809">Access</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[155px]" data-node-id="297:1810" data-name="Last modified">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="297:1811">Last modified</p>
            </div>
            <div class="content-stretch flex items-start justify-end overflow-clip pr-[11px] relative shrink-0 w-[124px]" data-node-id="297:1812" data-name="Actions">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="297:1813">Actions</p>
            </div>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[69px] items-center px-[20px] relative shrink-0 w-full" data-node-id="297:1814" data-name="Homepage-v3.fig">
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[324px]" data-node-id="I297:1814;296:1589" data-name="File">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[38px]" data-node-id="I297:1814;296:1590" data-name="Icon tile">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1814;296:1591" data-name="Icon/FileText">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1814;296:1591;51:880" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph19" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I297:1814;296:1598" data-name="File details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I297:1814;296:1599">Homepage-v3.fig</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I297:1814;296:1600">Figma · 8.4 MB</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[244px]" data-node-id="I297:1814;296:1601" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I297:1814;296:1602">Rejuvera Landing Page</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="I297:1814;296:1603" data-name="Access">
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I297:1814;296:1604" data-name="Access badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I297:1814;296:1605">Private</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[155px]" data-node-id="I297:1814;296:1606" data-name="Modified">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1814;296:1607">Today, 10:42 AM</p>
            </div>
            <div class="content-stretch flex gap-[18px] items-center justify-end overflow-clip relative shrink-0 w-[124px]" data-node-id="I297:1814;296:1608" data-name="Actions">
              <IconDownload class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="297:1845" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[69px] items-center px-[20px] relative shrink-0 w-full" data-node-id="297:1846" data-name="Brand Guidelines.pdf">
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[324px]" data-node-id="I297:1846;296:1589" data-name="File">
              <div class="bg-[var(--feedback-error-surface,#fef2f2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[38px]" data-node-id="I297:1846;296:1590" data-name="Icon tile">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1846;296:1591" data-name="Icon/FileText">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1846;296:1591;51:880" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph20" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I297:1846;296:1598" data-name="File details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I297:1846;296:1599">Brand Guidelines.pdf</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I297:1846;296:1600">PDF · 4.2 MB</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[244px]" data-node-id="I297:1846;296:1601" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I297:1846;296:1602">Brand Identity System</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="I297:1846;296:1603" data-name="Access">
              <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I297:1846;296:1604" data-name="Access badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I297:1846;296:1605">Shared with client</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[155px]" data-node-id="I297:1846;296:1606" data-name="Modified">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1846;296:1607">Today, 9:16 AM</p>
            </div>
            <div class="content-stretch flex gap-[18px] items-center justify-end overflow-clip relative shrink-0 w-[124px]" data-node-id="I297:1846;296:1608" data-name="Actions">
              <IconDownload class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="297:1877" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[69px] items-center px-[20px] relative shrink-0 w-full" data-node-id="297:1878" data-name="Mobile Prototype.fig">
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[324px]" data-node-id="I297:1878;296:1589" data-name="File">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[38px]" data-node-id="I297:1878;296:1590" data-name="Icon tile">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1878;296:1591" data-name="Icon/FileText">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1878;296:1591;51:880" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph19" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I297:1878;296:1598" data-name="File details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I297:1878;296:1599">Mobile Prototype.fig</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I297:1878;296:1600">Figma · 12.8 MB</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[244px]" data-node-id="I297:1878;296:1601" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I297:1878;296:1602">Mobile App UI Design</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="I297:1878;296:1603" data-name="Access">
              <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I297:1878;296:1604" data-name="Access badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I297:1878;296:1605">Shared with client</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[155px]" data-node-id="I297:1878;296:1606" data-name="Modified">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1878;296:1607">Yesterday</p>
            </div>
            <div class="content-stretch flex gap-[18px] items-center justify-end overflow-clip relative shrink-0 w-[124px]" data-node-id="I297:1878;296:1608" data-name="Actions">
              <IconDownload class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="297:1909" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[69px] items-center px-[20px] relative shrink-0 w-full" data-node-id="297:1910" data-name="Homepage Wireframes.pdf">
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[324px]" data-node-id="I297:1910;296:1589" data-name="File">
              <div class="bg-[var(--feedback-error-surface,#fef2f2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[38px]" data-node-id="I297:1910;296:1590" data-name="Icon tile">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1910;296:1591" data-name="Icon/FileText">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1910;296:1591;51:880" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph20" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I297:1910;296:1598" data-name="File details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I297:1910;296:1599">Homepage Wireframes.pdf</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I297:1910;296:1600">PDF · 2.1 MB</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[244px]" data-node-id="I297:1910;296:1601" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I297:1910;296:1602">Medilink Website Redesign</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="I297:1910;296:1603" data-name="Access">
              <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I297:1910;296:1604" data-name="Access badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I297:1910;296:1605">Shared with client</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[155px]" data-node-id="I297:1910;296:1606" data-name="Modified">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1910;296:1607">Yesterday</p>
            </div>
            <div class="content-stretch flex gap-[18px] items-center justify-end overflow-clip relative shrink-0 w-[124px]" data-node-id="I297:1910;296:1608" data-name="Actions">
              <IconDownload class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="297:1941" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[69px] items-center px-[20px] relative shrink-0 w-full" data-node-id="297:1942" data-name="Logo Variations.zip">
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[324px]" data-node-id="I297:1942;296:1589" data-name="File">
              <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[38px]" data-node-id="I297:1942;296:1590" data-name="Icon tile">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1942;296:1591" data-name="Icon/FileText">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1942;296:1591;51:880" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph21" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I297:1942;296:1598" data-name="File details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I297:1942;296:1599">Logo Variations.zip</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I297:1942;296:1600">ZIP · 18.6 MB</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[244px]" data-node-id="I297:1942;296:1601" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I297:1942;296:1602">Brand Identity System</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="I297:1942;296:1603" data-name="Access">
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I297:1942;296:1604" data-name="Access badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I297:1942;296:1605">Private</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[155px]" data-node-id="I297:1942;296:1606" data-name="Modified">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1942;296:1607">Nov 26</p>
            </div>
            <div class="content-stretch flex gap-[18px] items-center justify-end overflow-clip relative shrink-0 w-[124px]" data-node-id="I297:1942;296:1608" data-name="Actions">
              <IconDownload class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="297:1973" data-name="Row divider" />
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[69px] items-center px-[20px] relative shrink-0 w-full" data-node-id="297:1974" data-name="Client Brief.docx">
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[324px]" data-node-id="I297:1974;296:1589" data-name="File">
              <div class="bg-[var(--primary-100,#eae6ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[38px]" data-node-id="I297:1974;296:1590" data-name="Icon tile">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I297:1974;296:1591" data-name="Icon/FileText">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I297:1974;296:1591;51:880" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph19" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I297:1974;296:1598" data-name="File details">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I297:1974;296:1599">Client Brief.docx</p>
                <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I297:1974;296:1600">Word · 640 KB</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[244px]" data-node-id="I297:1974;296:1601" data-name="Project">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I297:1974;296:1602">Medilink Website Redesign</p>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="I297:1974;296:1603" data-name="Access">
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="I297:1974;296:1604" data-name="Access badge">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I297:1974;296:1605">Private</p>
              </div>
            </div>
            <div class="content-stretch flex items-center overflow-clip relative shrink-0 w-[155px]" data-node-id="I297:1974;296:1606" data-name="Modified">
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I297:1974;296:1607">Nov 25</p>
            </div>
            <div class="content-stretch flex gap-[18px] items-center justify-end overflow-clip relative shrink-0 w-[124px]" data-node-id="I297:1974;296:1608" data-name="Actions">
              <IconDownload class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
              <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
            </div>
          </div>
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="308:2799" data-name="Pagination divider" />
          <TablesPaginationFooter class-name="bg-[var(--surface-primary,white)] content-stretch flex h-[48px] items-center justify-between px-[20px] relative shrink-0 w-full" pagePosition="Page 1 of 1" resultRange="1–6 of 6 recent files" :showDisabledNext="true" :showNext="false" />
        </div>
      </div>
    </div>
  </div>
</template>
