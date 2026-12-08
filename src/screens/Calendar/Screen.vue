<script setup>
import Checkbox from './Checkbox.vue';
import IconMoreHorizontal from './IconMoreHorizontal.vue';
import CalendarAgendaRow from './CalendarAgendaRow.vue';
import CalendarDayCell from './CalendarDayCell.vue';
const imgChatGptImageSep212026073529Pm1 = import.meta.env.BASE_URL + 'assets/f9b2839d-68b7-4fc8-a9a9-05808cdb9e37.png';
const imgGlyph1 = import.meta.env.BASE_URL + 'assets/36cbbdc1-8207-4f97-be0b-fd098dc5090c.svg';
const imgUnreadNotifications = import.meta.env.BASE_URL + 'assets/f122b8b6-789a-4709-84c5-fe9dc7c66967.svg';
const imgGlyph2 = import.meta.env.BASE_URL + 'assets/efcc43c2-5332-46c4-a0ed-5da1934f31f9.svg';
const imgGlyph3 = import.meta.env.BASE_URL + 'assets/95e6acc9-fb33-4f38-9ffd-8fa724520575.svg';
const imgGlyph4 = import.meta.env.BASE_URL + 'assets/e37206e3-bb9b-4a19-8f17-e8a3160db449.svg';
const imgChevronDown = import.meta.env.BASE_URL + 'assets/37c44b37-978c-48e0-ab81-4a512db61309.svg';
const imgIconGrid = import.meta.env.BASE_URL + 'assets/9170e04e-1618-4ac2-a2e1-3233d4abbfe7.svg';
const imgGlyph5 = import.meta.env.BASE_URL + 'assets/8df7010e-1850-4374-8dbe-f77ea72b5027.svg';
const imgGlyph6 = import.meta.env.BASE_URL + 'assets/f94edd8c-b0d4-48dd-a1da-679180955645.svg';
const imgGlyph7 = import.meta.env.BASE_URL + 'assets/272afd03-734d-4213-b513-279f1b3d9107.svg';
const imgGlyph8 = import.meta.env.BASE_URL + 'assets/4da298c8-08c3-43aa-b50a-156be3029fb3.svg';
const imgGlyph9 = import.meta.env.BASE_URL + 'assets/a0bd1be4-31bf-418d-996c-caebfbfcd7cf.svg';
const imgGlyph10 = import.meta.env.BASE_URL + 'assets/de9850d5-3d46-48cc-b1b8-6619250bb087.svg';
const imgVector1 = import.meta.env.BASE_URL + 'assets/c8accbb0-3965-4a78-bcc9-c44194120025.svg';
const imgGlyph11 = import.meta.env.BASE_URL + 'assets/0260bdf9-7729-42d0-91df-5dce7d2e4483.svg';
const imgGlyph12 = import.meta.env.BASE_URL + 'assets/fcc197dd-c78f-43ad-a80b-e0c9181de8d2.svg';
const imgIcon1 = import.meta.env.BASE_URL + 'assets/d783fe1e-d548-4a81-9351-9184925dbd27.svg';
const imgFrame2 = import.meta.env.BASE_URL + 'assets/82ea2c29-588f-457c-a6e0-4aca03351a28.svg';
const imgGlyph13 = import.meta.env.BASE_URL + 'assets/9325ef6a-0f05-4be7-9c63-cb2e89274585.svg';
const imgGlyph14 = import.meta.env.BASE_URL + 'assets/ef62b568-2ee5-4f62-938c-1c520adaa800.svg';
const imgIcon2 = import.meta.env.BASE_URL + 'assets/659bdf6c-9d5e-4276-84e3-c1e7d88138b5.svg';
const imgGlyph15 = import.meta.env.BASE_URL + 'assets/2699342b-028d-4ee2-a7d4-eb6a6d371ee9.svg';
const imgCategoryColor = import.meta.env.BASE_URL + 'assets/915dbf27-e98c-4dce-8005-afbea373890b.svg';
const imgCategoryColor1 = import.meta.env.BASE_URL + 'assets/7a047395-4e5f-438a-bc38-9757b46868e1.svg';
const imgCategoryColor2 = import.meta.env.BASE_URL + 'assets/b70ee148-223b-4ea4-9099-bf6692a7f937.svg';
const imgCategoryColor3 = import.meta.env.BASE_URL + 'assets/1b3cf619-99fb-463b-ab0e-caf33440bc43.svg';
</script>

<template>
  <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full" data-node-id="290:573" data-name="Calendar">
    <div class="bg-[var(--surface-primary,white)] content-stretch flex h-[80px] items-center justify-between px-[var(--spacing-32,32px)] py-[var(--spacing-16,16px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-full" data-node-id="290:574" data-name="Dashboard Navbar">
      <div class="h-[55.194px] relative shrink-0 w-[145px]" data-node-id="I290:574;65:1057" data-name="ChatGPT Image Sep 21, 2026, 07_35_29 PM 1">
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" class="absolute h-[245.2%] left-[-20.65%] max-w-none top-[-70.62%] w-[140%]" :src="imgChatGptImageSep212026073529Pm1" />
        </div>
      </div>
      <div class="content-stretch flex gap-[var(--spacing-24,24px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I290:574;61:867" data-name="Right / Utilities &amp; profile">
        <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I290:574;61:868" data-name="Notifications &amp; messages">
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I290:574;61:869" data-name="Notifications">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I290:574;61:870" data-name="Notifications button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I290:574;61:870;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:574;61:870;18:33;51:773" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph1" />
                </div>
              </div>
            </div>
            <div class="absolute left-[28px] size-[8px] top-[4px]" data-node-id="I290:574;61:876" data-name="Unread notifications">
              <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgUnreadNotifications" />
            </div>
          </div>
          <div class="content-stretch flex gap-[var(--spacing-0,0px)] items-center p-[var(--spacing-0,0px)] relative shrink-0 size-[40px]" data-node-id="I290:574;61:877" data-name="Messages">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[40px]" data-node-id="I290:574;61:878" data-name="Messages button">
              <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I290:574;61:878;18:33" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:574;61:878;18:33;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph2" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-[var(--background-primary,#f8fafc)] content-stretch flex gap-[var(--spacing-4,4px)] items-center p-[var(--spacing-4,4px)] relative rounded-[var(--radius-full,9999px)] shrink-0" data-node-id="I290:574;61:884" data-name="Appearance">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I290:574;61:885" data-name="Use Light mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I290:574;61:885;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:574;61:885;18:15;51:1074" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph3" />
              </div>
            </div>
          </div>
          <button class="content-stretch cursor-pointer flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[32px]" data-node-id="I290:574;61:898" data-name="Use Dark mode">
            <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I290:574;61:898;18:15" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:574;61:898;18:15;51:1087" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph4" />
              </div>
            </div>
          </button>
        </div>
        <div class="bg-[var(--border-subtle,#e2e8f0)] h-[32px] relative shrink-0 w-px" data-node-id="I290:574;61:903" data-name="Utility divider" />
        <div class="content-stretch flex gap-[var(--spacing-12,12px)] items-center p-[var(--spacing-0,0px)] relative shrink-0" data-node-id="I290:574;61:904" data-name="User profile">
          <div class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[40px]" data-node-id="I290:574;61:905" data-name="Profile avatar">
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-brand,#533cd6)] whitespace-nowrap" data-node-id="I290:574;61:905;18:308">AM</p>
          </div>
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start not-italic p-[var(--spacing-0,0px)] relative shrink-0 whitespace-nowrap" data-node-id="I290:574;61:907" data-name="Profile details">
            <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I290:574;61:908">Alex Morgan</p>
            <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I290:574;61:909">Workspace admin</p>
          </div>
          <div class="relative shrink-0 size-[16px]" data-node-id="I290:574;61:910" data-name="ChevronDown">
            <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgChevronDown" />
          </div>
        </div>
      </div>
    </div>
    <div class="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="290:617" data-name="Workspace">
      <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col h-[856px] items-start justify-between p-[var(--spacing-24,24px)] relative rounded-[var(--radius-large,24px)] shrink-0 w-[239px]" data-node-id="290:618" data-name="Flowly / Dashboard Sidebar">
        <div class="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="I290:618;76:1934">
          <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-tertiary,#64748b)] tracking-[0.1px] whitespace-nowrap" data-node-id="I290:618;78:1085">WORKSPACE</p>
          <div class="content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start p-[var(--spacing-0,0px)] relative shrink-0 w-full" data-node-id="I290:618;78:1086" data-name="Navigation links">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I290:618;78:1087" data-name="Dashboard">
              <div class="relative shrink-0 size-[24px]" data-node-id="I290:618;78:1087;20:137" data-name="Icon/Grid">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIconGrid" />
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I290:618;78:1087;20:139">Dashboard</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I290:618;78:1092" data-name="Clients">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I290:618;78:1092;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:618;78:1092;20:137;51:791" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph5" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I290:618;78:1092;20:139">Clients</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I290:618;78:1101" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I290:618;78:1101;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:618;78:1101;20:137;51:875" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph6" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I290:618;78:1101;20:139">Projects</p>
            </div>
            <div class="bg-[var(--action-primary,#6a59f8)] content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I290:618;221:771" data-name="Projects">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I290:618;221:771;20:149" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:618;221:771;20:149;51:835" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph7" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--base-white,white)] whitespace-nowrap" data-node-id="I290:618;221:771;20:151">Calendar</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I290:618;78:1119" data-name="Files">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I290:618;78:1119;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:618;78:1119;20:137;51:880" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph8" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I290:618;78:1119;20:139">Files</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I290:618;78:1129" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I290:618;78:1129;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:618;78:1129;20:137;51:807" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph9" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I290:618;78:1129;20:139">Messages</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I290:618;78:1135" data-name="Invoices">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I290:618;78:1135;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:618;78:1135;20:137;51:1033" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph10" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I290:618;78:1135;20:139">Invoices</p>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col gap-[24px] h-[274px] items-start justify-end relative shrink-0 w-full" data-node-id="I290:618;76:2047">
          <div class="h-0 relative shrink-0 w-full" data-node-id="I290:618;76:1932">
            <div class="absolute inset-[-0.5px_-0.26%]">
              <img alt="" class="block max-w-none size-full" :src="imgVector1" />
            </div>
          </div>
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I290:618;76:2032">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I290:618;76:1986" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I290:618;76:1986;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:618;76:1986;20:137;51:829" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph11" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I290:618;76:1986;20:139">Settings</p>
            </div>
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I290:618;76:2012" data-name="Messages">
              <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I290:618;76:2012;20:137" data-name="Icon">
                <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:618;76:2012;20:137;51:1026" data-name="Glyph">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph12" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="I290:618;76:2012;20:139">Help and support</p>
            </div>
          </div>
          <div class="bg-[#0f172b] content-stretch flex flex-col items-start p-[var(--spacing-16,16px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I290:618;222:4300" data-name="Container">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] items-center relative shrink-0 w-[175.082px]" data-node-id="I290:618;222:4301" data-name="Container">
              <div class="relative shrink-0 size-[15.988px]" data-node-id="I290:618;222:4302" data-name="Icon">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIcon1" />
              </div>
              <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I290:618;222:4305" data-name="Text">
                <p class="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[var(--typography-caption-line-height,16px)] relative shrink-0 text-[color:var(--primary-300,#baadff)] text-[length:var(--typography-label-small-size,12px)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="I290:618;222:4306">Weekly focus</p>
              </div>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I290:618;222:4307" data-name="Paragraph:margin">
              <p class="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[22.75px] relative shrink-0 text-[color:var(--base-white,white)] text-[length:var(--typography-body-small-size,14px)] tracking-[var(--typography-h6-letter-spacing,0px)] w-full" data-node-id="I290:618;222:4308">You’ve completed 18 of 24 tasks this week.</p>
            </div>
            <div class="content-stretch flex flex-col items-start pt-[var(--spacing-12,12px)] relative shrink-0 w-full" data-node-id="I290:618;222:4309" data-name="Container:margin">
              <div class="bg-[#314158] content-stretch flex flex-col h-[5.986px] items-start overflow-clip relative rounded-[32298400px] shrink-0 w-full" data-node-id="I290:618;222:4310" data-name="Container">
                <div class="bg-[var(--primary-400,#9685fc)] h-[5.986px] relative rounded-[32298400px] shrink-0 w-[131.3px]" data-node-id="I290:618;222:4311" data-name="Container" />
              </div>
            </div>
          </div>
        </div>
        <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I290:618;214:8588">
          <div class="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I290:618;214:8590">
            <div class="content-stretch flex gap-[var(--spacing-8,8px)] h-[48px] items-center px-[var(--spacing-12,12px)] py-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 w-full" data-node-id="I290:618;214:8591" data-name="Messages">
              <div class="content-stretch flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="I290:618;214:8591;20:137" data-name="Icons/Actions/sign-out">
                <div class="relative shrink-0 size-[18px]" data-node-id="I290:618;214:8591;20:137;201:37230">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgFrame2" />
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--feedback-error,#b91c1c)] whitespace-nowrap" data-node-id="I290:618;214:8591;20:139">Logout</p>
            </div>
          </div>
        </div>
      </div>
      <div class="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative self-stretch" data-node-id="290:703" data-name="Calendar content">
        <div class="content-stretch flex h-[72px] items-start justify-between relative shrink-0 w-full" data-node-id="290:704" data-name="Calendar header">
          <div class="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="290:705" data-name="Page title">
            <p class="font-['Inter:Semi_Bold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.6px]" data-node-id="290:706">Calendar</p>
            <p class="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#475569)]" data-node-id="290:707">See meetings, milestones, and deadlines across every project.</p>
          </div>
          <div class="bg-[var(--action-primary,#6a59f8)] content-stretch drop-shadow-[0px_10px_7.5px_#ddd6ff,0px_4px_3px_#ddd6ff] flex gap-[var(--spacing-8,8px)] h-[40px] items-center px-[var(--spacing-20,20px)] py-[var(--spacing-0,0px)] relative rounded-[12px] shrink-0" data-node-id="290:708" data-name="New event">
            <div class="content-stretch flex items-start relative shrink-0 size-[20px]" data-node-id="I290:708;14:6" data-name="Icon">
              <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:708;14:6;51:835" data-name="Glyph">
                <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph13" />
              </div>
            </div>
            <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-on-action,white)] whitespace-nowrap" data-node-id="I290:708;14:8">New event</p>
          </div>
        </div>
        <div class="content-stretch flex flex-[1_0_0] gap-[16px] items-start min-h-px relative w-full" data-node-id="290:716" data-name="Calendar and agenda">
          <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col h-full items-start overflow-clip relative rounded-[16px] shrink-0 w-[785px]" data-node-id="290:717" data-name="Month calendar">
            <div class="content-stretch flex h-[76px] items-center justify-between overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="290:718" data-name="Calendar toolbar">
              <div class="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="290:719" data-name="Month controls">
                <p class="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[32px] not-italic relative shrink-0 text-[24px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.3px] whitespace-nowrap" data-node-id="290:720">July 2024</p>
                <div class="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="290:721" data-name="Navigate months">
                  <div class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[32px]" data-node-id="290:722" data-name="Previous month">
                    <div class="content-stretch flex items-start relative shrink-0 size-[16px]" data-node-id="I290:722;18:15" data-name="Icon">
                      <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:722;18:15;51:1064" data-name="Glyph">
                        <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph14" />
                      </div>
                    </div>
                  </div>
                  <div class="bg-[var(--action-secondary,#f4f2ff)] content-stretch flex gap-[var(--spacing-8,8px)] items-center justify-center p-[var(--spacing-0,0px)] relative rounded-[var(--radius-medium,16px)] shrink-0 size-[32px]" data-node-id="290:725" data-name="Next month">
                    <div class="relative shrink-0 size-[16px]" data-node-id="I290:725;18:15" data-name="Icon">
                      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgIcon2" />
                    </div>
                  </div>
                </div>
                <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="290:728" data-name="Today">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px] whitespace-nowrap" data-node-id="290:729">Today</p>
                </div>
              </div>
              <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-[4px] items-start overflow-clip p-[4px] relative rounded-[10px] shrink-0" data-node-id="290:730" data-name="Calendar views">
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="290:731" data-name="Month">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="290:732">Month</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="290:733" data-name="Week">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="290:734">Week</p>
                </div>
                <div class="content-stretch flex items-start overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-node-id="290:735" data-name="Day">
                  <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="290:736">Day</p>
                </div>
              </div>
            </div>
            <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex gap-px h-[36px] items-start overflow-clip relative shrink-0 w-full" data-node-id="290:737" data-name="Weekday headings">
              <div class="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip px-[var(--spacing-8,8px)] relative" data-node-id="290:738" data-name="Mon">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="290:739">Mon</p>
              </div>
              <div class="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip px-[var(--spacing-8,8px)] relative" data-node-id="290:740" data-name="Tue">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="290:741">Tue</p>
              </div>
              <div class="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip px-[var(--spacing-8,8px)] relative" data-node-id="290:742" data-name="Wed">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="290:743">Wed</p>
              </div>
              <div class="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip px-[var(--spacing-8,8px)] relative" data-node-id="290:744" data-name="Thu">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="290:745">Thu</p>
              </div>
              <div class="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip px-[var(--spacing-8,8px)] relative" data-node-id="290:746" data-name="Fri">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="290:747">Fri</p>
              </div>
              <div class="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip px-[var(--spacing-8,8px)] relative" data-node-id="290:748" data-name="Sat">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="290:749">Sat</p>
              </div>
              <div class="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip px-[var(--spacing-8,8px)] relative" data-node-id="290:750" data-name="Sun">
                <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="290:751">Sun</p>
              </div>
            </div>
            <div class="bg-[var(--border-subtle,#e2e8f0)] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-h-px overflow-clip relative w-full" data-node-id="290:752" data-name="Calendar grid">
              <div class="content-stretch flex flex-[1_0_0] gap-px items-start min-h-px overflow-clip relative w-full" data-node-id="290:753" data-name="Week 1">
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" event1="" event2="" />
                <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:759" data-name="July 2">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:759;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I290:759;289:571">2</p>
                  </div>
                  <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="I290:759;289:572" data-name="Event 1" data-category="client-meetings">
                    <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px]" data-node-id="I290:759;289:573">Design review</p>
                  </div>
                </div>
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="3" event1="" event2="" />
                <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:769" data-name="July 4">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:769;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I290:769;289:571">4</p>
                  </div>
                  <div class="bg-[#edf3ff] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="I290:769;289:572" data-name="Event 1" data-category="focus-time">
                    <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[#274fb5] text-[12px] tracking-[0.1px]" data-node-id="I290:769;289:573">Client call</p>
                  </div>
                </div>
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="5" event1="" event2="" />
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="6" event1="" event2="" />
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="7" event1="" event2="" />
              </div>
              <div class="content-stretch flex flex-[1_0_0] gap-px items-start min-h-px overflow-clip relative w-full" data-node-id="290:789" data-name="Week 2">
                <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:790" data-name="July 8">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:790;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I290:790;289:571">8</p>
                  </div>
                  <div class="bg-[var(--feedback-error-surface,#fef2f2)] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="I290:790;289:572" data-name="Event 1" data-category="deadlines">
                    <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--error-600,#dc2626)] tracking-[0.1px]" data-node-id="I290:790;289:573">Wireframes due</p>
                  </div>
                </div>
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="9" event1="" event2="" />
                <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:800" data-name="July 10">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:800;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I290:800;289:571">10</p>
                  </div>
                  <div class="bg-[#fff6de] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="I290:800;289:572" data-name="Event 1" data-category="personal">
                    <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[#855500] text-[12px] tracking-[0.1px]" data-node-id="I290:800;289:573">Team sync</p>
                  </div>
                </div>
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="11" event1="" event2="" />
                <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:810" data-name="July 12">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:810;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I290:810;289:571">12</p>
                  </div>
                  <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="I290:810;289:572" data-name="Event 1" data-category="personal">
                    <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px]" data-node-id="I290:810;289:573">Prototype test</p>
                  </div>
                </div>
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="13" event1="" event2="" />
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="14" event1="" event2="" />
              </div>
              <div class="content-stretch flex flex-[1_0_0] gap-px items-start min-h-px overflow-clip relative w-full" data-node-id="290:825" data-name="Week 3">
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="15" event1="" event2="" />
                <div class="bg-[var(--primary-50,#f4f2ff)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:831" data-name="July 16">
                  <div class="bg-[var(--action-primary,#6a59f8)] content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:831;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--base-white,white)] whitespace-nowrap" data-node-id="I290:831;289:571">16</p>
                  </div>
                  <div class="bg-[var(--primary-100,#eae6ff)] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="I290:831;289:572" data-name="Event 1" data-category="client-meetings">
                    <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px]" data-node-id="I290:831;289:573">Client call</p>
                  </div>
                  <div class="bg-[var(--feedback-error-surface,#fef2f2)] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="I290:831;289:574" data-name="Event 2" data-category="deadlines">
                    <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--error-600,#dc2626)] tracking-[0.1px]" data-node-id="I290:831;289:575">Homepage due</p>
                  </div>
                </div>
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="17" event1="" event2="" />
                <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:841" data-name="July 18">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:841;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I290:841;289:571">18</p>
                  </div>
                  <div class="bg-[#fff6de] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="I290:841;289:572" data-name="Event 1" data-category="personal">
                    <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[#855500] text-[12px] tracking-[0.1px]" data-node-id="I290:841;289:573">Logo delivery</p>
                  </div>
                </div>
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="19" event1="" event2="" />
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="20" event1="" event2="" />
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="21" event1="" event2="" />
              </div>
              <div class="content-stretch flex flex-[1_0_0] gap-px items-start min-h-px overflow-clip relative w-full" data-node-id="290:861" data-name="Week 4">
                <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:862" data-name="July 22">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:862;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I290:862;289:571">22</p>
                  </div>
                  <div class="bg-[#edf3ff] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="I290:862;289:572" data-name="Event 1" data-category="focus-time">
                    <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[#274fb5] text-[12px] tracking-[0.1px]" data-node-id="I290:862;289:573">Project kickoff</p>
                  </div>
                </div>
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="23" event1="" event2="" />
                <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:872" data-name="July 24">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:872;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I290:872;289:571">24</p>
                  </div>
                  <div class="bg-[var(--feedback-success-surface,#f0fdf4)] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="I290:872;289:572" data-name="Event 1" data-category="personal">
                    <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--success-700,#15803d)] tracking-[0.1px]" data-node-id="I290:872;289:573">Sprint review</p>
                  </div>
                </div>
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="25" event1="" event2="" />
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="26" event1="" event2="" />
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="27" event1="" event2="" />
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="28" event1="" event2="" />
              </div>
              <div class="content-stretch flex flex-[1_0_0] gap-px items-start min-h-px overflow-clip relative w-full" data-node-id="290:897" data-name="Week 5">
                <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:898" data-name="July 29">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:898;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)] whitespace-nowrap" data-node-id="I290:898;289:571">29</p>
                  </div>
                  <div class="bg-[var(--feedback-error-surface,#fef2f2)] content-stretch flex items-start overflow-clip pl-[7px] pr-[5px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="I290:898;289:572" data-name="Event 1" data-category="deadlines">
                    <p class="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--error-600,#dc2626)] tracking-[0.1px]" data-node-id="I290:898;289:573">Invoice reminder</p>
                  </div>
                </div>
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="30" event1="" event2="" />
                <CalendarDayCell class-name="bg-[var(--surface-primary,white)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" date="31" event1="" event2="" />
                <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:913" data-name="August 1">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:913;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-tertiary,#64748b)] whitespace-nowrap" data-node-id="I290:913;289:571">1</p>
                  </div>
                </div>
                <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:918" data-name="August 2">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:918;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-tertiary,#64748b)] whitespace-nowrap" data-node-id="I290:918;289:571">2</p>
                  </div>
                </div>
                <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:923" data-name="August 3">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:923;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-tertiary,#64748b)] whitespace-nowrap" data-node-id="I290:923;289:571">3</p>
                  </div>
                </div>
                <div class="bg-[var(--background-secondary,#f1f5f9)] content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-w-px pb-[8px] pt-[9px] px-[8px] relative" data-node-id="290:928" data-name="August 4">
                  <div class="content-stretch flex items-center justify-center overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="I290:928;289:570" data-name="Day number">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-tertiary,#64748b)] whitespace-nowrap" data-node-id="I290:928;289:571">4</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[320px]" data-node-id="290:933" data-name="Calendar details">
            <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-full" data-node-id="290:934" data-name="Selected day">
              <div class="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start not-italic overflow-clip p-[var(--spacing-16,16px)] relative shrink-0 w-full whitespace-nowrap" data-node-id="290:935" data-name="Selected day heading">
                <p class="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-brand,#533cd6)] tracking-[0.1px]" data-node-id="290:936">Selected day</p>
                <p class="font-['Inter:Semi_Bold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.3px]" data-node-id="290:937">Tuesday, July 16</p>
              </div>
              <div class="bg-[var(--border-subtle,#e2e8f0)] h-px relative shrink-0 w-full" data-node-id="290:938" data-name="Divider" />
              <div class="content-stretch flex flex-col items-start overflow-clip px-[var(--spacing-16,16px)] py-[var(--spacing-8,8px)] relative shrink-0 w-full" data-node-id="290:939" data-name="Day agenda">
                <CalendarAgendaRow class-name="content-stretch flex gap-[10px] h-[66px] items-center relative shrink-0 w-full" />
                <div class="content-stretch flex gap-[10px] h-[66px] items-center relative shrink-0 w-full" data-node-id="290:952" data-name="Homepage due">
                  <div class="content-stretch flex items-start overflow-clip relative shrink-0 w-[64px]" data-node-id="I290:952;289:577" data-name="Time">
                    <p class="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px] whitespace-nowrap" data-node-id="I290:952;289:578">2:00 PM</p>
                  </div>
                  <div class="bg-[var(--error-400,#f87171)] h-[38px] relative rounded-[2px] shrink-0 w-[3px]" data-node-id="I290:952;289:579" data-name="Category indicator" />
                  <div class="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic overflow-clip relative whitespace-nowrap" data-node-id="I290:952;289:580" data-name="Details">
                    <p class="font-['Inter:Medium'] font-medium leading-[20px] relative shrink-0 text-[14px] text-[color:var(--text-primary,#0f172a)]" data-node-id="I290:952;289:581">Homepage due</p>
                    <p class="font-['Inter:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#475569)] tracking-[0.1px]" data-node-id="I290:952;289:582">Flowly workspace · 1 hour</p>
                  </div>
                  <IconMoreHorizontal class-name="content-stretch flex items-start relative shrink-0 size-[24px]" />
                </div>
              </div>
            </div>
            <div class="bg-[var(--action-primary,#6a59f8)] content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[var(--spacing-16,16px)] relative rounded-[16px] shrink-0 w-full" data-node-id="290:964" data-name="This week">
              <div class="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="290:965" data-name="Weekly hours">
                <div class="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start not-italic overflow-clip relative shrink-0 text-[color:var(--base-white,white)] whitespace-nowrap" data-node-id="290:966" data-name="Hours">
                  <p class="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] tracking-[0.1px]" data-node-id="290:967">This week</p>
                  <p class="font-['Inter:Semi_Bold'] font-semibold leading-[40px] relative shrink-0 text-[32px] tracking-[-0.6px]" data-node-id="290:968">14 hours</p>
                </div>
                <div class="bg-[var(--primary-400,#9685fc)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]" data-node-id="290:969" data-name="Clock tile">
                  <div class="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="290:970" data-name="Icon/Clock">
                    <div class="flex-[1_0_0] h-full min-w-px relative" data-node-id="I290:970;51:843" data-name="Glyph">
                      <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgGlyph15" />
                    </div>
                  </div>
                </div>
              </div>
              <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--base-white,white)] whitespace-nowrap" data-node-id="290:974">6 meetings · 3 deadlines</p>
              <div class="bg-[var(--primary-400,#9685fc)] content-stretch flex items-start overflow-clip relative rounded-[3px] shrink-0 w-full" data-node-id="290:975" data-name="Weekly progress">
                <div class="bg-[var(--base-white,white)] h-[5px] relative rounded-[3px] shrink-0 w-[186px]" data-node-id="290:976" data-name="Progress" />
              </div>
            </div>
            <div class="bg-[var(--surface-primary,white)] content-stretch flex flex-col gap-[6px] items-start overflow-clip p-[var(--spacing-16,16px)] relative rounded-[16px] shrink-0 w-full" data-node-id="290:977" data-name="Calendar visibility">
              <p class="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--text-primary,#0f172a)] tracking-[-0.2px] whitespace-nowrap" data-node-id="290:978">Calendar visibility</p>
              <div class="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="290:979" data-name="Client meetings">
                <Checkbox class-name="content-stretch flex gap-[var(--spacing-8,8px)] items-center px-[var(--spacing-0,0px)] py-[var(--spacing-8,8px)] relative rounded-[var(--radius-medium,16px)] shrink-0" :showLabel="false" />
                <div class="relative shrink-0 size-[8px]" data-node-id="290:986" data-name="Category color">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgCategoryColor" />
                </div>
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="290:987">Client meetings</p>
              </div>
              <div class="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="290:988" data-name="Deadlines">
                <Checkbox class-name="content-stretch flex gap-[var(--spacing-8,8px)] items-center px-[var(--spacing-0,0px)] py-[var(--spacing-8,8px)] relative rounded-[var(--radius-medium,16px)] shrink-0" :showLabel="false" />
                <div class="relative shrink-0 size-[8px]" data-node-id="290:994" data-name="Category color">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgCategoryColor1" />
                </div>
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="290:995">Deadlines</p>
              </div>
              <div class="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="290:996" data-name="Focus time">
                <Checkbox class-name="content-stretch flex gap-[var(--spacing-8,8px)] items-center px-[var(--spacing-0,0px)] py-[var(--spacing-8,8px)] relative rounded-[var(--radius-medium,16px)] shrink-0" :showLabel="false" />
                <div class="relative shrink-0 size-[8px]" data-node-id="290:1002" data-name="Category color">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgCategoryColor2" />
                </div>
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="290:1003">Focus time</p>
              </div>
              <div class="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="290:1004" data-name="Personal">
                <Checkbox class-name="content-stretch flex gap-[var(--spacing-8,8px)] items-center px-[var(--spacing-0,0px)] py-[var(--spacing-8,8px)] relative rounded-[var(--radius-medium,16px)] shrink-0" :showLabel="false" />
                <div class="relative shrink-0 size-[8px]" data-node-id="290:1010" data-name="Category color">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" :src="imgCategoryColor3" />
                </div>
                <p class="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#475569)] whitespace-nowrap" data-node-id="290:1011">Personal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
