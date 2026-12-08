<script setup>
import MessagesChatBubble from './MessagesChatBubble.vue';
import IconFileText from './IconFileText.vue';
import IconFolder from './IconFolder.vue';
import Avatar from './Avatar.vue';
import SearchInput from './SearchInput.vue';
const imgChatGptImageSep212026073529Pm1 = import.meta.env.BASE_URL + 'assets/a7a46834-f6cb-42f7-952e-268422ac7614.png';
const imgGlyph2 = import.meta.env.BASE_URL + 'assets/753cdf30-8ce3-4cd7-8009-8e14a7e321a7.svg';
const imgUnreadNotifications = import.meta.env.BASE_URL + 'assets/2128d738-7d19-468a-bf4b-c9679c89add2.svg';
const imgGlyph3 = import.meta.env.BASE_URL + 'assets/aae30113-b16b-40a2-9ac3-04edc61cd0d4.svg';
const imgGlyph4 = import.meta.env.BASE_URL + 'assets/73663990-dbb0-4323-9549-5fa2aae32a2c.svg';
const imgGlyph5 = import.meta.env.BASE_URL + 'assets/65b6daa1-bbaf-41b7-aec3-334d6c95d311.svg';
const imgChevronDown = import.meta.env.BASE_URL + 'assets/03032c22-7073-4458-b002-56402882e435.svg';
const imgIconGrid = import.meta.env.BASE_URL + 'assets/dfa3bd8c-0dbe-4487-8165-ec80d34ec457.svg';
const imgGlyph6 = import.meta.env.BASE_URL + 'assets/3c810a4e-9070-42cd-9e5f-34efa2417e08.svg';
const imgGlyph7 = import.meta.env.BASE_URL + 'assets/b97da83f-7375-498c-a8ce-4483f89fca89.svg';
const imgGlyph8 = import.meta.env.BASE_URL + 'assets/9b8aa68f-fcd3-4662-a0a1-d1aefc444c90.svg';
const imgGlyph9 = import.meta.env.BASE_URL + 'assets/5994cdff-cb63-43b4-a9f8-f27c0cf96f82.svg';
const imgGlyph10 = import.meta.env.BASE_URL + 'assets/1ac166f1-ac6c-42d3-8a2c-5c9e0ea5f2d0.svg';
const imgGlyph11 = import.meta.env.BASE_URL + 'assets/3d0a6d4b-f413-4d75-99d3-821d4b057ae0.svg';
const imgVector1 = import.meta.env.BASE_URL + 'assets/faa1b6fe-85e2-49c4-b10c-24eee90723d7.svg';
const imgGlyph12 = import.meta.env.BASE_URL + 'assets/471d8703-db84-46c1-9dcb-e552172415c3.svg';
const imgGlyph13 = import.meta.env.BASE_URL + 'assets/45314cda-4bdf-4c3f-9319-58659dd33b47.svg';
const imgIcon1 = import.meta.env.BASE_URL + 'assets/183faf26-4f32-4349-b2db-fbdf204132de.svg';
const imgFrame2 = import.meta.env.BASE_URL + 'assets/bc4c5baa-7d4f-4d98-84fc-e3e51fa8d52e.svg';
const imgGlyph14 = import.meta.env.BASE_URL + 'assets/84c49727-e3a1-424c-85a7-b9e70c6910a8.svg';
const imgUnread = import.meta.env.BASE_URL + 'assets/61d2e346-d905-45ea-927b-9a58be8462b6.svg';
const imgGlyph15 = import.meta.env.BASE_URL + 'assets/8ee3799e-e158-4f43-ab9e-1f58d4e2b544.svg';
const imgOpenProject = import.meta.env.BASE_URL + 'assets/5297a0ed-1e84-430e-9293-2c2fc2a29925.svg';
const imgGlyph16 = import.meta.env.BASE_URL + 'assets/062d1ead-c60a-404c-82a5-4c9a53df694d.svg';
const imgGlyph17 = import.meta.env.BASE_URL + 'assets/e556f38b-698b-4485-be28-186a21a23a81.svg';
const imgGlyph18 = import.meta.env.BASE_URL + 'assets/014fbe48-c7c6-49cf-9a35-a0b3a1d745dd.svg';
</script>

<template>
  <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full" data-node-id="306:2517" data-name="Messages">
    <div class="bg-[var(--surface-primary,white)] content-stretch flex h-[80px] items-center justify-between px-[var(--spacing-32,32px)] py-[var(--spacing-16,16px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-full" data-node-id="306:2518" data-name="Dashboard Navbar">
      <div class="h-[55.194px] relative shrink-0 w-[145px]" data-node-id="I306:2518;65:1057" data-name="ChatGPT Image Sep 21, 2026, 07_35_29 PM 1">
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" class="absolute h-[245.2%] left-[-20.65%] max-w-none top-[-70.62%] w-[140%]" :src="imgChatGptImageSep212026073529Pm1" />
        </div>
      </div>
      <div class="content-stretch flex gap-[var(--spacing-24,24px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I306:2518;61:867" data-name="Right / Utilities &amp; profile">
        <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I306:2518;61:868" data-name="Notifications &amp; messages">
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I306:2518;61:869" data-name="Notifications">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I306:2518;61:870" data-name="Notifications button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I306:2518;61:870;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2518;61:870;18:33;51:773" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph2" />
                </div>
              </div>
            </div>
            <div class="absolute left-[28px] size-[8px] top-[4px]" data-node-id="I306:2518;61:876" data-name="Unread notifications">
              <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgUnreadNotifications" />
            </div>
          </div>
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I306:2518;61:877" data-name="Messages">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I306:2518;61:878" data-name="Messages button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I306:2518;61:878;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2518;61:878;18:33;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph3" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex gap-[var(--spacing-4,4px)] items-center p-[var(--spacing-4,4px)] relative rounded-[var(--radius-full,9999px)] shrink-0" data-node-id="I306:2518;61:884" data-name="Appearance">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I306:2518;61:885" data-name="Use Light mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I306:2518;61:885;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2518;61:885;18:15;51:1074" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph4" />
              </div>
            </div>
          </div>
          <button class="content-stretch cursor-pointer flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I306:2518;61:898" data-name="Use Dark mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I306:2518;61:898;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2518;61:898;18:15;51:1087" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph5" />
              </div>
            </div>
          </button>
        </div>
        <div class="bg-[var(--border-subtle,#e2e8f0)] h-[32px] relative shrink-0 w-px" data-node-id="I306:2518;61:903" data-name="Utility divider" />
        <div class="content-stretch flex gap-[var(--spacing-12,12px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I306:2518;61:904" data-name="User profile">
          <div class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[40px]" data-node-id="I306:2518;61:905" data-name="Profile avatar">
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-brand,#533cd6)] whitespace-nowrap" data-node-id="I306:2518;61:905;18:308">AM</p>
          </div>
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start not-italic p-[var(--spacing-0,0px)] relative shrink-0 whitespace-nowrap" data-node-id="I306:2518;61:907" data-name="Profile details">
            <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I306:2518;61:908">Alex Morgan</p>
            <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I306:2518;61:909">Workspace admin</p>
          </div>
          <div class="relative shrink-0 size-[16px]" data-node-id="I306:2518;61:910" data-name="ChevronDown">
            <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgChevronDown" />
          </div>
        </div>
      </div>
    </div>
    <div class="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="306:2561" data-name="Workspace">
      <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col h-[856px] items-start justify-between p-[var(--spacing-24,24px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-[239px]" data-node-id="306:2562" data-name="Flowly / Dashboard Sidebar">
        <div class="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="I306:2562;76:1934">
          <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-tertiary,#64748b)] tracking-[0.1px] whitespace-nowrap" data-node-id="I306:2562;78:1085">WORKSPACE</p>
          <div class="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative shrink-0 w-full" data-node-id="I306:2562;78:1086" data-name="Navigation links">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I306:2562;78:1087" data-name="Dashboard">
              <div class="relative shrink-0 size-[24px]" data-node-id="I306:2562;78:1087;20:137" data-name="Icon/Grid">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIconGrid" />
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2562;78:1087;20:139">Dashboard</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I306:2562;78:1092" data-name="Clients">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I306:2562;78:1092;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2562;78:1092;20:137;51:791" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph6" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2562;78:1092;20:139">Clients</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I306:2562;78:1101" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I306:2562;78:1101;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2562;78:1101;20:137;51:875" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph7" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2562;78:1101;20:139">Projects</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I306:2562;221:771" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I306:2562;221:771;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2562;221:771;20:137;51:835" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph8" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2562;221:771;20:139">Calendar</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I306:2562;78:1119" data-name="Files">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I306:2562;78:1119;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2562;78:1119;20:137;51:880" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph9" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2562;78:1119;20:139">Files</p>
            </div>
            <div class="bg-[var(--action-primary,#6a59f8)] content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I306:2562;78:1129" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I306:2562;78:1129;20:149" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2562;78:1129;20:149;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph10" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--base-white,white)] whitespace-nowrap" data-node-id="I306:2562;78:1129;20:151">Messages</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I306:2562;78:1135" data-name="Invoices">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I306:2562;78:1135;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2562;78:1135;20:137;51:1033" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph11" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2562;78:1135;20:139">Invoices</p>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col gap-[24px] h-[274px] items-start justify-end relative shrink-0 w-full" data-node-id="I306:2562;76:2047">
          <div class="h-0 relative shrink-0 w-full" data-node-id="I306:2562;76:1932">
            <div class="absolute inset-[-0.5px_-0.26%]">
              <img alt="" class="block max-w-none size-full" :src="imgVector1" />
            </div>
          </div>
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I306:2562;76:2032">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I306:2562;76:1986" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I306:2562;76:1986;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2562;76:1986;20:137;51:829" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph12" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2562;76:1986;20:139">Settings</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I306:2562;76:2012" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I306:2562;76:2012;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2562;76:2012;20:137;51:1026" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph13" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2562;76:2012;20:139">Help and support</p>
            </div>
          </div>
          <div class="bg-[#0f172b] content-stretch flex flex-col items-start p-[var(--spacing-16,16px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I306:2562;222:4300" data-name="Container">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center relative shrink-0 w-[175.082px]" data-node-id="I306:2562;222:4301" data-name="Container">
              <div class="relative shrink-0 size-[15.988px]" data-node-id="I306:2562;222:4302" data-name="Icon">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIcon1" />
              </div>
              <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I306:2562;222:4305" data-name="Text">
                <p class="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[var(--typography-caption-line-height,16px)] relative shrink-0 text-[color:var(--primary-300,#baadff)] text-[length:var(--typography-label-small-size,12px)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="I306:2562;222:4306">Weekly focus</p>
              </div>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I306:2562;222:4307" data-name="Paragraph:margin">
              <p class="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[22.75px] relative shrink-0 text-[color:var(--base-white,white)] text-[length:var(--typography-body-small-size,14px)] tracking-[var(--typography-h6-letter-spacing,0px)] w-full" data-node-id="I306:2562;222:4308">You’ve completed 18 of 24 tasks this week.</p>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I306:2562;222:4309" data-name="Container:margin">
              <div class="bg-[#314158] content-stretch flex flex-col h-[5.986px] items-start overflow-clip relative rounded-[32298400px] shrink-0 w-full" data-node-id="I306:2562;222:4310" data-name="Container">
                <div class="bg-[var(--primary-400,#9685fc)] h-[5.986px] relative rounded-[32298400px] shrink-0 w-[131.3px]" data-node-id="I306:2562;222:4311" data-name="Container" />
              </div>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I306:2562;214:8588">
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I306:2562;214:8590">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I306:2562;214:8591" data-name="Messages">
              <div class="content-stretch flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="I306:2562;214:8591;20:137" data-name="Icons/Actions/sign-out">
                <div class="relative shrink-0 size-[18px]" data-node-id="I306:2562;214:8591;20:137;201:37230">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgFrame2" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--feedback-error,#b91c1c)] whitespace-nowrap" data-node-id="I306:2562;214:8591;20:139">Logout</p>
            </div>
          </div>
        </div>
      </div>
      <div class="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-node-id="306:2647" data-name="Messages content">
        <div class="content-stretch flex h-[72px] items-start justify-between relative shrink-0 w-full" data-node-id="306:2648" data-name="Messages header">
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="306:2649" data-name="Title">
            <p class="font-['Inter:Semi_Bold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.6px]" data-node-id="306:2650">Messages</p>
            <p class="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#475569)]" data-node-id="306:2651">Keep client conversations and project decisions in one place.</p>
          </div>
          <div class="bg-[var(--action-primary,#6a59f8)] content-stretch drop-shadow-[0px_10px_7.5px_#ddd6ff,0px_4px_3px_#ddd6ff] flex gap-[var(--spacing-8,8px)] h-[40px] items-center px-[var(--spacing-20,20px)] py-[var(--spacing-0,0px)] relative rounded-[12px] shrink-0" data-node-id="306:2652" data-name="New message">
            <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I306:2652;14:6" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2652;14:6;51:912" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph14" />
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-on-action,white)] whitespace-nowrap" data-node-id="I306:2652;14:8">New message</p>
          </div>
        </div>
        <div class="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="306:2659" data-name="Messaging workspace">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col h-[768px] items-start overflow-clip relative rounded-[16px] shrink-0 w-[330px]" data-node-id="306:2660" data-name="Conversation inbox">
            <div class="content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[16px] relative shrink-0 w-full" data-node-id="306:2661" data-name="Inbox controls">
              <p class="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.2px] whitespace-nowrap" data-node-id="306:2662">Inbox</p>
              <SearchInput class-name="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative rounded-[8px] shrink-0 w-full" value="Search conversations…" />
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[4px] items-center overflow-clip p-[4px] relative rounded-[10px] shrink-0" data-node-id="306:2670" data-name="Conversation filters">
                <div class="bg-[var(--surface-primary,white)] content-stretch flex items-center overflow-clip px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="306:2671" data-name="All">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="306:2672">All</p>
                </div>
                <div class="[word-break:break-word] content-stretch flex font-['Inter:Medium'] font-medium gap-[6px] items-center leading-[16px] not-italic overflow-clip px-[12px] py-[6px] relative rounded-[8px] shrink-0 text-[12px] tracking-[0.1px] whitespace-nowrap" data-node-id="306:2673" data-name="Unread">
                  <p class="relative shrink-0 text-[color:var(--text-secondary,#475569)]" data-node-id="306:2674">Unread</p>
                  <p class="relative shrink-0 text-[color:var(--text-brand,#533cd6)]" data-node-id="306:2675">2</p>
                </div>
              </div>
            </div>
            <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="306:2676" data-name="Divider" />
            <div class="content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[var(--spacing-16,16px)] py-[10px] relative shrink-0 w-full" data-node-id="306:2677" data-name="Conversations">
              <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex gap-[10px] h-[76px] items-center px-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="306:2678" data-name="Sara Kim">
                <div class="bg-[var(--primary-100,#eae6ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[19px] shrink-0 size-[38px]" data-node-id="I306:2678;305:2518" data-name="Initials">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-brand,#533cd6)] whitespace-nowrap" data-node-id="I306:2678;305:2519">SK</p>
                </div>
                <div class="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-w-px overflow-clip relative" data-node-id="I306:2678;305:2520" data-name="Conversation details">
                  <div class="[word-break:break-word] content-stretch flex items-center justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="I306:2678;305:2521" data-name="Sender and time">
                    <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I306:2678;305:2522">Sara Kim</p>
                    <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I306:2678;305:2523">10:42 AM</p>
                  </div>
                  <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I306:2678;305:2524" data-name="Preview and unread">
                    <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2678;305:2525">Thanks! The layout looks good.</p>
                  </div>
                </div>
              </div>
              <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[10px] h-[76px] items-center px-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="306:2688" data-name="Liam Roberts">
                <div class="bg-[var(--accent-secondary-surface,#fff5ef)] content-stretch flex items-center justify-center overflow-clip relative rounded-[19px] shrink-0 size-[38px]" data-node-id="I306:2688;305:2518" data-name="Initials">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--secondary-700,#bf5c33)] whitespace-nowrap" data-node-id="I306:2688;305:2519">LR</p>
                </div>
                <div class="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-w-px overflow-clip relative" data-node-id="I306:2688;305:2520" data-name="Conversation details">
                  <div class="[word-break:break-word] content-stretch flex items-center justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="I306:2688;305:2521" data-name="Sender and time">
                    <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I306:2688;305:2522">Liam Roberts</p>
                    <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I306:2688;305:2523">9:16 AM</p>
                  </div>
                  <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I306:2688;305:2524" data-name="Preview and unread">
                    <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2688;305:2525">I added notes on the logo.</p>
                    <div class="relative shrink-0 size-[8px]" data-node-id="I306:2688;305:2526" data-name="Unread">
                      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgUnread" />
                    </div>
                  </div>
                </div>
              </div>
              <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[10px] h-[76px] items-center px-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="306:2698" data-name="Maya Chen">
                <div class="bg-[var(--primary-100,#eae6ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[19px] shrink-0 size-[38px]" data-node-id="I306:2698;305:2518" data-name="Initials">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-brand,#533cd6)] whitespace-nowrap" data-node-id="I306:2698;305:2519">MC</p>
                </div>
                <div class="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-w-px overflow-clip relative" data-node-id="I306:2698;305:2520" data-name="Conversation details">
                  <div class="[word-break:break-word] content-stretch flex items-center justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="I306:2698;305:2521" data-name="Sender and time">
                    <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I306:2698;305:2522">Maya Chen</p>
                    <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I306:2698;305:2523">Yesterday</p>
                  </div>
                  <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I306:2698;305:2524" data-name="Preview and unread">
                    <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2698;305:2525">Can we review the prototype?</p>
                    <div class="relative shrink-0 size-[8px]" data-node-id="I306:2698;305:2526" data-name="Unread">
                      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgUnread" />
                    </div>
                  </div>
                </div>
              </div>
              <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[10px] h-[76px] items-center px-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="306:2708" data-name="Noah Williams">
                <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[19px] shrink-0 size-[38px]" data-node-id="I306:2708;305:2518" data-name="Initials">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--success-700,#15803d)] whitespace-nowrap" data-node-id="I306:2708;305:2519">NW</p>
                </div>
                <div class="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-w-px overflow-clip relative" data-node-id="I306:2708;305:2520" data-name="Conversation details">
                  <div class="[word-break:break-word] content-stretch flex items-center justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="I306:2708;305:2521" data-name="Sender and time">
                    <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I306:2708;305:2522">Noah Williams</p>
                    <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I306:2708;305:2523">Yesterday</p>
                  </div>
                  <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I306:2708;305:2524" data-name="Preview and unread">
                    <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2708;305:2525">The feedback is ready.</p>
                  </div>
                </div>
              </div>
              <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[10px] h-[76px] items-center px-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="306:2718" data-name="Olivia Park">
                <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex items-center justify-center overflow-clip relative rounded-[19px] shrink-0 size-[38px]" data-node-id="I306:2718;305:2518" data-name="Initials">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2718;305:2519">OP</p>
                </div>
                <div class="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-w-px overflow-clip relative" data-node-id="I306:2718;305:2520" data-name="Conversation details">
                  <div class="[word-break:break-word] content-stretch flex items-center justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="I306:2718;305:2521" data-name="Sender and time">
                    <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I306:2718;305:2522">Olivia Park</p>
                    <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I306:2718;305:2523">Tue</p>
                  </div>
                  <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I306:2718;305:2524" data-name="Preview and unread">
                    <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2718;305:2525">I’ll send the scope tomorrow.</p>
                  </div>
                </div>
              </div>
              <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[10px] h-[76px] items-center px-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="306:2728" data-name="Jamie Lee">
                <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[19px] shrink-0 size-[38px]" data-node-id="I306:2728;305:2518" data-name="Initials">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-brand,#533cd6)] whitespace-nowrap" data-node-id="I306:2728;305:2519">JL</p>
                </div>
                <div class="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-w-px overflow-clip relative" data-node-id="I306:2728;305:2520" data-name="Conversation details">
                  <div class="[word-break:break-word] content-stretch flex items-center justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="I306:2728;305:2521" data-name="Sender and time">
                    <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I306:2728;305:2522">Jamie Lee</p>
                    <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I306:2728;305:2523">Mon</p>
                  </div>
                  <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I306:2728;305:2524" data-name="Preview and unread">
                    <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I306:2728;305:2525">You shared the handoff files.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col h-[768px] items-start min-w-px overflow-clip relative rounded-[16px]" data-node-id="306:2738" data-name="Open conversation">
            <div class="content-stretch flex items-center justify-between overflow-clip px-[var(--spacing-16,16px)] py-[16px] relative shrink-0 w-full" data-node-id="306:2739" data-name="Conversation header">
              <div class="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="306:2740" data-name="Client identity">
                <Avatar class-name="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[40px]" initials="SK" />
                <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="306:2743" data-name="Client">
                  <p class="font-['Inter:Semi_Bold'] font-semibold leading-[28px] relative shrink-0 text-[20px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.2px]" data-node-id="306:2744">Sara Kim</p>
                  <p class="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)]" data-node-id="306:2745">Medilink</p>
                </div>
              </div>
              <div class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[32px]" data-node-id="306:2746" data-name="Conversation actions">
                <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I306:2746;18:15" data-name="Icon">
                  <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2746;18:15;51:952" data-name="Glyph">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph15" />
                  </div>
                </div>
              </div>
            </div>
            <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex items-center justify-between overflow-clip px-[var(--spacing-16,16px)] py-[10px] relative shrink-0 w-full" data-node-id="306:2749" data-name="Linked project">
              <div class="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="306:2750" data-name="Project details">
                <IconFolder class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="306:2754">Medilink Website Redesign</p>
              </div>
              <a class="bg-[var(--surface-primary,white)] content-stretch cursor-pointer flex gap-[6px] items-center overflow-clip px-[10px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="306:2755" data-name="Open Medilink project">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] text-left tracking-[0.1px] whitespace-nowrap" data-node-id="306:2756">View project</p>
                <div class="relative shrink-0 size-[16px]" data-node-id="306:2757" data-name="Open project">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgOpenProject" />
                </div>
              </a>
            </div>
            <div class="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip px-[var(--spacing-16,16px)] py-[16px] relative w-full" data-node-id="306:2759" data-name="Conversation timeline">
              <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="306:2760" data-name="Date divider">
                <div class="bg-[var(--border-subtle,#e2e8f0)] flex-[1_0_0] h-px min-w-px relative" data-node-id="306:2761" data-name="Divider" />
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="306:2762">Today</p>
                <div class="bg-[var(--border-subtle,#e2e8f0)] flex-[1_0_0] h-px min-w-px relative" data-node-id="306:2763" data-name="Divider" />
              </div>
              <MessagesChatBubble class-name="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[450px]" message="Hi Alex! Could you share the latest homepage prototype before our review?" />
              <div class="content-stretch flex flex-col gap-[8px] items-end overflow-clip relative shrink-0 w-full" data-node-id="306:2768" data-name="Sent message">
                <div class="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[450px]" data-node-id="306:2769" data-name="You · 10:28 AM">
                  <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I306:2769;305:2528">You · 10:28 AM</p>
                  <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex flex-col items-start overflow-clip px-[14px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="I306:2769;305:2529" data-name="Message bubble">
                    <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] w-full" data-node-id="I306:2769;305:2530">Hi Sara, I’ve attached the latest prototype. If the desktop layout looks good, could you confirm so I can prepare the handoff?</p>
                  </div>
                </div>
                <div class="bg-[var(--surface-primary,white)] border border-[var(--border-subtle,#e2e8f0)] border-solid content-stretch flex items-center justify-between overflow-clip px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-[450px]" data-node-id="306:2773" data-name="Shared attachment">
                  <div class="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="306:2774" data-name="Attachment details">
                    <IconFileText class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
                    <div class="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="306:2782" data-name="File">
                      <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="306:2783">Homepage Prototype.fig</p>
                      <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="306:2784">Figma · 8.4 MB</p>
                    </div>
                  </div>
                  <div class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[32px]" data-node-id="306:2785" data-name="Download attachment">
                    <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I306:2785;18:15" data-name="Icon">
                      <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2785;18:15;51:896" data-name="Glyph">
                        <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph16" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <MessagesChatBubble class-name="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[450px]" message="Thanks! The desktop layout looks good. I’ll confirm the mobile layout after our review." metadata="Sara Kim · 10:42 AM" />
            </div>
            <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="306:2792" data-name="Divider" />
            <div class="content-stretch flex flex-col items-start overflow-clip p-[var(--spacing-16,16px)] relative shrink-0 w-full" data-node-id="306:2793" data-name="Reply composer">
              <div class="bg-[var(--surface-primary,white)] border border-[var(--border-subtle,#e2e8f0)] border-solid content-stretch flex flex-col gap-[8px] items-start overflow-clip px-[12px] py-[10px] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="306:2794" data-name="Reply field">
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="306:2795">Write a reply…</p>
                <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="306:2796" data-name="Reply controls">
                  <div class="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="306:2797" data-name="Attachment action">
                    <div class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[32px]" data-node-id="306:2798" data-name="Attach file">
                      <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I306:2798;18:15" data-name="Icon">
                        <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2798;18:15;51:924" data-name="Glyph">
                          <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph17" />
                        </div>
                      </div>
                    </div>
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="306:2801">Attach file</p>
                  </div>
                  <div class="bg-[var(--action-disabled,#e2e8f0)] content-stretch flex gap-[var(--spacing-8,8px)] h-[40px] items-center justify-center px-[var(--spacing-16,16px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-[152px]" data-node-id="306:2802" data-name="Send reply">
                    <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I306:2802;14:22" data-name="Icon">
                      <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I306:2802;14:22;51:812" data-name="Glyph">
                        <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph18" />
                      </div>
                    </div>
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-disabled,#94a3b8)] whitespace-nowrap" data-node-id="I306:2802;14:24">Send</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
