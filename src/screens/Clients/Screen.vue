<script setup>
import TablesPaginationFooter from './TablesPaginationFooter.vue';
import ClientsDirectoryRow from './ClientsDirectoryRow.vue';
import SearchInput from './SearchInput.vue';
const imgChatGptImageSep212026073529Pm1 = import.meta.env.BASE_URL + 'assets/e389253e-3732-4aed-b145-cbd3f9d523f0.png';
const imgGlyph2 = import.meta.env.BASE_URL + 'assets/67eef7ea-287d-4b3b-baaa-c21faa5f8c5e.svg';
const imgUnreadNotifications = import.meta.env.BASE_URL + 'assets/3e9d185d-0d57-4cb4-b2cd-c11439e2acda.svg';
const imgGlyph3 = import.meta.env.BASE_URL + 'assets/00437cd9-15ee-44ea-8764-4d832d36dc64.svg';
const imgGlyph4 = import.meta.env.BASE_URL + 'assets/80dfb094-6197-409c-8b2a-051c2ce7c14c.svg';
const imgGlyph5 = import.meta.env.BASE_URL + 'assets/6346474f-61b8-4f9a-84f3-e9d8815ac9d7.svg';
const imgChevronDown = import.meta.env.BASE_URL + 'assets/4d7965fa-6a8b-4746-acbf-8719cda59ae4.svg';
const imgIconGrid = import.meta.env.BASE_URL + 'assets/d68e46dd-2ebb-4800-a680-b63cbe7705e6.svg';
const imgGlyph6 = import.meta.env.BASE_URL + 'assets/4b143e71-20a8-4584-acf9-9fc5369847a4.svg';
const imgGlyph7 = import.meta.env.BASE_URL + 'assets/77002957-d69e-47b5-8139-668c2a1f2f90.svg';
const imgGlyph8 = import.meta.env.BASE_URL + 'assets/2925a553-9bd2-4f5d-9ad8-7caa44bc610c.svg';
const imgGlyph9 = import.meta.env.BASE_URL + 'assets/ea5f8b9f-7146-40aa-9785-d11eda4cf021.svg';
const imgGlyph10 = import.meta.env.BASE_URL + 'assets/6d551d04-1d0b-4310-b0bb-c6fa139f8f9f.svg';
const imgGlyph11 = import.meta.env.BASE_URL + 'assets/37a804e7-c259-46d6-8eac-733885a3cfec.svg';
const imgVector1 = import.meta.env.BASE_URL + 'assets/5347e270-10ab-454e-afc2-e6206252a32d.svg';
const imgGlyph12 = import.meta.env.BASE_URL + 'assets/44e6c2d6-88ed-4a95-8c1b-4b00db1fb541.svg';
const imgGlyph13 = import.meta.env.BASE_URL + 'assets/a17c6965-bf50-4734-b561-642786abc79d.svg';
const imgIcon2 = import.meta.env.BASE_URL + 'assets/966336c4-b811-46b2-85a0-a36a6e6b82f3.svg';
const imgFrame2 = import.meta.env.BASE_URL + 'assets/786b737c-b69f-4513-a76b-486f4789e76c.svg';
const imgGlyph14 = import.meta.env.BASE_URL + 'assets/6429df6b-829e-4832-a5b5-8eff7e83c345.svg';
const imgGlyph15 = import.meta.env.BASE_URL + 'assets/95fa50f9-d62c-4f5b-92fc-fffd485f7b8a.svg';
const imgGlyph16 = import.meta.env.BASE_URL + 'assets/672991af-4a51-42dc-98cc-89e793585143.svg';
const imgGlyph17 = import.meta.env.BASE_URL + 'assets/d072f5ab-35a2-4c15-989c-6d74fe1797d2.svg';
const imgIconCheck = import.meta.env.BASE_URL + 'assets/37b208b6-298d-4d4c-8576-19b28e047939.svg';
</script>

<template>
  <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full" data-node-id="286:267" data-name="Clients">
    <div class="bg-[var(--surface-primary,white)] content-stretch flex h-[80px] items-center justify-between px-[var(--spacing-32,32px)] py-[var(--spacing-16,16px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-full" data-node-id="286:268" data-name="Dashboard Navbar">
      <div class="h-[55.194px] relative shrink-0 w-[145px]" data-node-id="I286:268;65:1057" data-name="ChatGPT Image Sep 21, 2026, 07_35_29 PM 1">
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" class="absolute h-[245.2%] left-[-20.65%] max-w-none top-[-70.62%] w-[140%]" :src="imgChatGptImageSep212026073529Pm1" />
        </div>
      </div>
      <div class="content-stretch flex gap-[var(--spacing-24,24px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I286:268;61:867" data-name="Right / Utilities &amp; profile">
        <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I286:268;61:868" data-name="Notifications &amp; messages">
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I286:268;61:869" data-name="Notifications">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I286:268;61:870" data-name="Notifications button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I286:268;61:870;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:268;61:870;18:33;51:773" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph2" />
                </div>
              </div>
            </div>
            <div class="absolute left-[28px] size-[8px] top-[4px]" data-node-id="I286:268;61:876" data-name="Unread notifications">
              <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgUnreadNotifications" />
            </div>
          </div>
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I286:268;61:877" data-name="Messages">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I286:268;61:878" data-name="Messages button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I286:268;61:878;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:268;61:878;18:33;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph3" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex gap-[var(--spacing-4,4px)] items-center p-[var(--spacing-4,4px)] relative rounded-[var(--radius-full,9999px)] shrink-0" data-node-id="I286:268;61:884" data-name="Appearance">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I286:268;61:885" data-name="Use Light mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I286:268;61:885;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:268;61:885;18:15;51:1074" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph4" />
              </div>
            </div>
          </div>
          <button class="content-stretch cursor-pointer flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I286:268;61:898" data-name="Use Dark mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I286:268;61:898;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:268;61:898;18:15;51:1087" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph5" />
              </div>
            </div>
          </button>
        </div>
        <div class="bg-[var(--border-subtle,#e2e8f0)] h-[32px] relative shrink-0 w-px" data-node-id="I286:268;61:903" data-name="Utility divider" />
        <div class="content-stretch flex gap-[var(--spacing-12,12px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I286:268;61:904" data-name="User profile">
          <div class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[40px]" data-node-id="I286:268;61:905" data-name="Profile avatar">
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-brand,#533cd6)] whitespace-nowrap" data-node-id="I286:268;61:905;18:308">AM</p>
          </div>
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start not-italic p-[var(--spacing-0,0px)] relative shrink-0 whitespace-nowrap" data-node-id="I286:268;61:907" data-name="Profile details">
            <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I286:268;61:908">Alex Morgan</p>
            <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I286:268;61:909">Workspace admin</p>
          </div>
          <div class="relative shrink-0 size-[16px]" data-node-id="I286:268;61:910" data-name="ChevronDown">
            <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgChevronDown" />
          </div>
        </div>
      </div>
    </div>
    <div class="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="286:311" data-name="Workspace">
      <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col h-[856px] items-start justify-between p-[var(--spacing-24,24px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-[239px]" data-node-id="286:312" data-name="Flowly / Dashboard Sidebar">
        <div class="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="I286:312;76:1934">
          <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-tertiary,#64748b)] tracking-[0.1px] whitespace-nowrap" data-node-id="I286:312;78:1085">WORKSPACE</p>
          <div class="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative shrink-0 w-full" data-node-id="I286:312;78:1086" data-name="Navigation links">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I286:312;78:1087" data-name="Dashboard">
              <div class="relative shrink-0 size-[24px]" data-node-id="I286:312;78:1087;20:137" data-name="Icon/Grid">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIconGrid" />
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I286:312;78:1087;20:139">Dashboard</p>
            </div>
            <div class="bg-[var(--action-primary,#6a59f8)] content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I286:312;78:1092" data-name="Clients">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I286:312;78:1092;20:149" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:312;78:1092;20:149;51:791" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph6" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--base-white,white)] whitespace-nowrap" data-node-id="I286:312;78:1092;20:151">Clients</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I286:312;78:1101" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I286:312;78:1101;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:312;78:1101;20:137;51:875" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph7" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I286:312;78:1101;20:139">Projects</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I286:312;221:771" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I286:312;221:771;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:312;221:771;20:137;51:835" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph8" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I286:312;221:771;20:139">Calendar</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I286:312;78:1119" data-name="Files">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I286:312;78:1119;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:312;78:1119;20:137;51:880" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph9" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I286:312;78:1119;20:139">Files</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I286:312;78:1129" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I286:312;78:1129;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:312;78:1129;20:137;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph10" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I286:312;78:1129;20:139">Messages</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I286:312;78:1135" data-name="Invoices">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I286:312;78:1135;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:312;78:1135;20:137;51:1033" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph11" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I286:312;78:1135;20:139">Invoices</p>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col gap-[24px] h-[274px] items-start justify-end relative shrink-0 w-full" data-node-id="I286:312;76:2047">
          <div class="h-0 relative shrink-0 w-full" data-node-id="I286:312;76:1932">
            <div class="absolute inset-[-0.5px_-0.26%]">
              <img alt="" class="block max-w-none size-full" :src="imgVector1" />
            </div>
          </div>
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I286:312;76:2032">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I286:312;76:1986" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I286:312;76:1986;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:312;76:1986;20:137;51:829" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph12" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I286:312;76:1986;20:139">Settings</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I286:312;76:2012" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I286:312;76:2012;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:312;76:2012;20:137;51:1026" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph13" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I286:312;76:2012;20:139">Help and support</p>
            </div>
          </div>
          <div class="bg-[#0f172b] content-stretch flex flex-col items-start p-[var(--spacing-16,16px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I286:312;222:4300" data-name="Container">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center relative shrink-0 w-[175.082px]" data-node-id="I286:312;222:4301" data-name="Container">
              <div class="relative shrink-0 size-[15.988px]" data-node-id="I286:312;222:4302" data-name="Icon">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIcon2" />
              </div>
              <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I286:312;222:4305" data-name="Text">
                <p class="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[var(--typography-caption-line-height,16px)] relative shrink-0 text-[color:var(--primary-300,#baadff)] text-[length:var(--typography-label-small-size,12px)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="I286:312;222:4306">Weekly focus</p>
              </div>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I286:312;222:4307" data-name="Paragraph:margin">
              <p class="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[22.75px] relative shrink-0 text-[color:var(--base-white,white)] text-[length:var(--typography-body-small-size,14px)] tracking-[var(--typography-h6-letter-spacing,0px)] w-full" data-node-id="I286:312;222:4308">You’ve completed 18 of 24 tasks this week.</p>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I286:312;222:4309" data-name="Container:margin">
              <div class="bg-[#314158] content-stretch flex flex-col h-[5.986px] items-start overflow-clip relative rounded-[32298400px] shrink-0 w-full" data-node-id="I286:312;222:4310" data-name="Container">
                <div class="bg-[var(--primary-400,#9685fc)] h-[5.986px] relative rounded-[32298400px] shrink-0 w-[131.3px]" data-node-id="I286:312;222:4311" data-name="Container" />
              </div>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I286:312;214:8588">
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I286:312;214:8590">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I286:312;214:8591" data-name="Messages">
              <div class="content-stretch flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="I286:312;214:8591;20:137" data-name="Icons/Actions/sign-out">
                <div class="relative shrink-0 size-[18px]" data-node-id="I286:312;214:8591;20:137;201:37230">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgFrame2" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--feedback-error,#b91c1c)] whitespace-nowrap" data-node-id="I286:312;214:8591;20:139">Logout</p>
            </div>
          </div>
        </div>
      </div>
      <div class="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-node-id="286:397" data-name="Clients content">
        <div class="content-stretch flex h-[72px] items-start justify-between relative shrink-0 w-full" data-node-id="286:398" data-name="Clients header">
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="286:399" data-name="Page title">
            <p class="font-['Inter:Semi_Bold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.6px]" data-node-id="286:400">Clients</p>
            <p class="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#475569)]" data-node-id="286:401">Manage client relationships, projects, and billing in one place.</p>
          </div>
          <div class="bg-[var(--action-primary,#6a59f8)] content-stretch drop-shadow-[0px_10px_7.5px_#ddd6ff] flex gap-[var(--spacing-8,8px)] h-[40px] items-center px-[var(--spacing-20,20px)] py-[var(--spacing-0,0px)] relative rounded-[12px] shrink-0" data-node-id="286:402" data-name="Add client">
            <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I286:402;14:6" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:402;14:6;51:799" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph14" />
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-on-action,white)] whitespace-nowrap" data-node-id="I286:402;14:8">Add client</p>
          </div>
        </div>
        <div class="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="286:405" data-name="Client metrics">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[126px] items-end min-w-px p-[16px] relative rounded-[16px]" data-node-id="286:406" data-name="Total clients">
            <div class="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I286:406;284:284" data-name="Metric overview">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="I286:406;284:285" data-name="Metric icon">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I286:406;284:286" data-name="Icon/Users">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:406;284:286;51:791" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph15" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I286:406;284:292" data-name="Metric value">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="I286:406;284:293">Total clients</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[36px] relative shrink-0 text-[28px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.4px]" data-node-id="I286:406;284:294">24</p>
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I286:406;284:295">↑ 3 this month</p>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[126px] items-end min-w-px p-[16px] relative rounded-[16px]" data-node-id="286:419" data-name="Active clients">
            <div class="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I286:419;284:284" data-name="Metric overview">
              <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="I286:419;284:285" data-name="Metric icon">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I286:419;284:286" data-name="Icon/CheckCircle">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:419;284:286;51:1006" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph16" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I286:419;284:292" data-name="Metric value">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="I286:419;284:293">Active clients</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[36px] relative shrink-0 text-[28px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.4px]" data-node-id="I286:419;284:294">18</p>
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I286:419;284:295">75% of total clients</p>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[126px] items-end min-w-px p-[16px] relative rounded-[16px]" data-node-id="286:432" data-name="Client revenue">
            <div class="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I286:432;284:284" data-name="Metric overview">
              <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="I286:432;284:285" data-name="Metric icon">
                <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I286:432;284:286" data-name="Icon/CreditCard">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I286:432;284:286;51:1033" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph17" />
                  </div>
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I286:432;284:292" data-name="Metric value">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="I286:432;284:293">Client revenue</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[36px] relative shrink-0 text-[28px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.4px]" data-node-id="I286:432;284:294">$78.4k</p>
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I286:432;284:295">↑ 12.5% this quarter</p>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[126px] items-end min-w-px p-[16px] relative rounded-[16px]" data-node-id="286:445" data-name="Retention rate">
            <div class="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I286:445;284:284" data-name="Metric overview">
              <div class="bg-[var(--primary-100,#eae6ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="I286:445;284:285" data-name="Metric icon">
                <div class="relative shrink-0 size-[24px]" data-node-id="I286:445;284:286" data-name="Icon/Check">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIconCheck" />
                </div>
              </div>
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I286:445;284:292" data-name="Metric value">
                <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="I286:445;284:293">Retention rate</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[36px] relative shrink-0 text-[28px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.4px]" data-node-id="I286:445;284:294">94%</p>
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px] whitespace-nowrap" data-node-id="I286:445;284:295">↑ 2.4% from last year</p>
          </div>
        </div>
        <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-full" data-node-id="286:458" data-name="Client directory">
          <div class="content-stretch flex h-[76px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="286:459" data-name="Directory toolbar">
            <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="286:460" data-name="Directory title">
              <p class="font-['Inter:Semi_Bold'] font-semibold leading-[28px] relative shrink-0 text-[20px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.2px]" data-node-id="286:461">Client directory</p>
              <p class="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="286:462">5 clients shown</p>
            </div>
            <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="286:463" data-name="Directory controls">
              <SearchInput class-name="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative rounded-[8px] shrink-0 w-[256px]" />
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[4px] items-start overflow-clip p-[4px] relative rounded-[10px] shrink-0" data-node-id="286:472" data-name="Status filters">
                <div class="bg-[var(--surface-primary,white)] content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="286:473" data-name="All clients">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="286:474">All clients</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="286:475" data-name="Active">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="286:476">Active</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="286:477" data-name="Pending">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="286:478">Pending</p>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[16px] h-[44px] items-center overflow-clip px-[24px] relative shrink-0 w-full" data-node-id="286:479" data-name="Column headers">
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[224px]" data-node-id="286:480" data-name="Client">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="286:481">Client</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[240px]" data-node-id="286:482" data-name="Primary contact">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="286:483">Primary contact</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[138px]" data-node-id="286:484" data-name="Projects">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="286:485">Projects</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[145px]" data-node-id="286:486" data-name="Total value">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="286:487">Total value</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[157px]" data-node-id="286:488" data-name="Last activity">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="286:489">Last activity</p>
            </div>
            <div class="content-stretch flex items-start overflow-clip relative shrink-0" data-node-id="285:1848" data-name="Last activity">
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="285:1849">Actions</p>
            </div>
          </div>
          <ClientsDirectoryRow class-name="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[90px] items-center px-[24px] relative shrink-0 w-full" />
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="286:515" data-name="Row divider" />
          <ClientsDirectoryRow activity="2 hours ago" class-name="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[90px] items-center px-[24px] relative shrink-0 w-full" clientName="Aura Studio" contact="Liam Roberts" email="liam@aurastudio.com" initials="AS" projects="2 projects" value="$12,850" />
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="286:541" data-name="Row divider" />
          <ClientsDirectoryRow activity="Yesterday" class-name="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[90px] items-center px-[24px] relative shrink-0 w-full" clientName="Lumino Tech" contact="Maya Chen" email="maya@lumino.io" initials="LT" projects="4 projects" value="$24,200" />
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="286:567" data-name="Row divider" />
          <ClientsDirectoryRow activity="Jul 12" class-name="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[90px] items-center px-[24px] relative shrink-0 w-full" clientName="Rejuvera" contact="Noah Williams" email="noah@rejuvera.com" initials="RJ" projects="1 project" value="$7,500" />
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="286:593" data-name="Row divider" />
          <ClientsDirectoryRow activity="Jul 10" class-name="bg-[var(--surface-primary,white)] content-stretch flex gap-[16px] h-[90px] items-center px-[24px] relative shrink-0 w-full" clientName="Northstar Labs" contact="Olivia Park" email="olivia@northstar.co" initials="NL" projects="2 projects" :showActive="false" :showPending="true" value="$9,900" />
          <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="308:2773" data-name="Pagination divider" />
          <TablesPaginationFooter class-name="bg-[var(--surface-primary,white)] content-stretch flex h-[48px] items-center justify-between px-[20px] relative shrink-0 w-full" />
        </div>
      </div>
    </div>
  </div>
</template>
