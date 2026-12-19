<template>
    <div class="partner-page">
        <div v-if="!isReady" class="d-flex align-items-center justify-content-center position-fixed top-0 start-0 w-100 h-100 bg-white"
            style="z-index: 9999;">
            <div class="spinner-border" style="width: 3rem; height: 3rem; color: #872980 !important;" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        </div>
        <LayoutProfileHeader />

        <template v-if="isReady">
            <!-- Banner -->
            <div class="container-lg pt-3 pt-lg-4">
                <div class="pp-banner">
                    <div class="d-flex flex-column flex-md-row align-items-center gap-4 px-4 py-4 position-relative">
                        <div class="pp-avatar">
                            <svg width="110" height="110" viewBox="0 0 110 110">
                                <circle cx="55" cy="55" r="50" fill="transparent" stroke="rgba(255,255,255,0.12)" stroke-width="7" />
                                <circle cx="55" cy="55" r="50" fill="transparent" stroke="#B13AFB" stroke-width="7"
                                    stroke-linecap="round" stroke-dasharray="314.16"
                                    :stroke-dashoffset="314.16 - (completion * 314.16) / 100"
                                    style="transition: stroke-dashoffset 0.8s ease;" />
                            </svg>
                            <div class="pp-avatar-inner">
                                <img v-if="logoPreview" :src="logoPreview" alt="Profile" />
                                <i v-else class="ti ti-user"></i>
                            </div>
                            <div class="pp-avatar-pill">{{ completion }}%</div>
                        </div>

                        <div class="flex-grow-1 text-center text-md-start">
                            <h1 class="pp-name">{{ fullName }}</h1>
                            <div class="d-flex flex-wrap justify-content-center justify-content-md-start gap-2 mb-2">
                                <span class="pp-chip pp-chip--solid">Partner ID: {{ partnerId }}</span>
                                <span class="pp-chip pp-chip--outline">{{ roleLabel }}</span>
                            </div>
                            <div class="pp-meta d-flex flex-wrap justify-content-center justify-content-md-start gap-3">
                                <span v-if="person.email"><i class="ti ti-mail"></i> {{ person.email }}</span>
                                <span v-if="person.mobile"><i class="ti ti-phone"></i> +91 {{ person.mobile }}</span>
                                <span v-if="person.city"><i class="ti ti-map-pin"></i> {{ person.city }}<template v-if="person.state">, {{ person.state }}</template></span>
                            </div>
                        </div>

                        <span class="pp-status" :class="{ 'pp-status--done': completion === 100 }">
                            {{ completion === 100 ? 'Profile Complete' : 'Profile Incomplete' }}
                        </span>
                    </div>
                </div>
            </div>

            <div class="container-lg py-4">
                <div class="row g-4">
                    <!-- Main column -->
                    <div class="col-lg-8 d-flex flex-column gap-4">

                        <!-- 1. Authorised Person Details -->
                        <section class="pp-card">
                            <header class="pp-card__head">
                                <span class="pp-step" :class="{ 'pp-step--done': personDone }"><i class="ti" :class="personDone ? 'ti-check' : 'ti-point-filled'"></i></span>
                                <h2 class="pp-card__title">Authorised Person Details</h2>
                                <span class="pp-tag pp-tag--required ms-auto">Required</span>
                                <button type="button" class="pp-icon-btn" :class="{ active: editing.person }" aria-label="Edit authorised person details" @click="toggleEdit('person')"><i class="ti ti-pencil"></i></button>
                                <button type="button" class="pp-icon-btn pp-icon-btn--plain" :aria-label="open.person ? 'Collapse' : 'Expand'" @click="open.person = !open.person"><i class="ti" :class="open.person ? 'ti-chevron-up' : 'ti-chevron-down'"></i></button>
                            </header>
                            <div v-show="open.person" class="pp-card__body">
                                <fieldset :disabled="!editing.person">
                                    <div class="row g-3">
                                        <div class="col-md-4"><label class="pp-label">First Name <b>*</b></label><input v-model.trim="person.first_name" class="pp-input" /></div>
                                        <div class="col-md-4"><label class="pp-label">Last Name <b>*</b></label><input v-model.trim="person.last_name" class="pp-input" /></div>
                                        <div class="col-md-4">
                                            <label class="pp-label">Mobile Number with Country Code <b>*</b></label>
                                            <div class="pp-group"><span>+91</span><input v-model.trim="person.mobile" class="pp-input" inputmode="numeric" maxlength="10" /></div>
                                        </div>
                                        <div class="col-md-4"><label class="pp-label">Email ID <b>*</b></label><input v-model.trim="person.email" type="email" class="pp-input" /></div>
                                        <div class="col-md-4"><label class="pp-label">Alternate Email ID <b>*</b></label><input v-model.trim="person.alt_email" type="email" class="pp-input" /></div>
                                        <div class="col-md-8"><label class="pp-label">Address <b>*</b></label><input v-model.trim="person.address" class="pp-input" /></div>
                                        <div class="col-md-4"><label class="pp-label">Landmark <b>*</b></label><input v-model.trim="person.landmark" class="pp-input" /></div>
                                        <div class="col-6 col-md-3"><label class="pp-label">City <b>*</b></label><input v-model.trim="person.city" class="pp-input" /></div>
                                        <div class="col-6 col-md-3"><label class="pp-label">State <b>*</b></label>
                                            <select v-model="person.state" class="pp-input"><option value="">Select</option><option v-for="s in STATES" :key="s">{{ s }}</option></select></div>
                                        <div class="col-6 col-md-3"><label class="pp-label">PIN Code <b>*</b></label><input v-model.trim="person.pincode" class="pp-input" inputmode="numeric" maxlength="6" /></div>
                                        <div class="col-6 col-md-3"><label class="pp-label">Country <b>*</b></label>
                                            <select v-model="person.country" class="pp-input"><option>India</option><option>Other</option></select></div>
                                    </div>
                                </fieldset>
                                <p v-if="errors.person" class="pp-error mt-3">{{ errors.person }}</p>
                                <div v-if="editing.person" class="pp-actions"><button type="button" class="pp-btn pp-btn--solid" @click="saveSection('person')">Save</button></div>
                            </div>
                        </section>

                        <!-- 2. Organization Details -->
                        <section class="pp-card">
                            <header class="pp-card__head">
                                <span class="pp-step" :class="{ 'pp-step--done': orgDone }"><i class="ti" :class="orgDone ? 'ti-check' : 'ti-point-filled'"></i></span>
                                <h2 class="pp-card__title">Organization Details</h2>
                                <span class="pp-tag ms-auto">Optional</span>
                                <button type="button" class="pp-icon-btn" :class="{ active: editing.org }" aria-label="Edit organization details" @click="toggleEdit('org')"><i class="ti ti-pencil"></i></button>
                                <button type="button" class="pp-icon-btn pp-icon-btn--plain" :aria-label="open.org ? 'Collapse' : 'Expand'" @click="open.org = !open.org"><i class="ti" :class="open.org ? 'ti-chevron-up' : 'ti-chevron-down'"></i></button>
                            </header>
                            <div v-show="open.org" class="pp-card__body">
                                <fieldset :disabled="!editing.org">
                                    <label class="pp-label">Type of Organization</label>
                                    <div class="pp-segment mb-3">
                                        <button v-for="t in ORG_TYPES" :key="t" type="button" :class="{ active: org.type === t }" @click="org.type = t">{{ t }}</button>
                                    </div>
                                    <div class="row g-3">
                                        <div class="col-md-4"><label class="pp-label">Legal Name of Organization</label><input v-model.trim="org.legal_name" class="pp-input" /></div>
                                        <div class="col-md-4"><label class="pp-label">Trade Name/Brand Name</label><input v-model.trim="org.trade_name" class="pp-input" /></div>
                                        <div class="col-md-4"><label class="pp-label">Official Email ID</label><input v-model.trim="org.email" type="email" class="pp-input" /></div>
                                        <div class="col-md-4"><label class="pp-label">Website Link</label><input v-model.trim="org.website" class="pp-input" /></div>
                                        <div class="col-md-4">
                                            <label class="pp-label">Office Number with Country Code</label>
                                            <div class="pp-group"><span>+91</span><input v-model.trim="org.office_phone" class="pp-input" inputmode="numeric" /></div>
                                        </div>
                                    </div>

                                    <hr class="pp-divider" />
                                    <h3 class="pp-subtitle">Statutory details and documents</h3>
                                    <div class="row g-3">
                                        <div v-for="f in STATUTORY" :key="f.key" class="col-md-6">
                                            <label class="pp-label">{{ f.label }}</label>
                                            <input v-model.trim="org[f.key]" class="pp-input" />
                                            <div class="pp-file-row">
                                                <span v-if="files[f.file]" class="pp-file pp-file--ok"><i class="ti ti-check"></i> {{ files[f.file] }}</span>
                                                <span v-else class="pp-file pp-file--missing"><i class="ti ti-alert-circle"></i> No file uploaded</span>
                                                <label class="pp-btn pp-btn--outline">
                                                    {{ files[f.file] ? 'Change' : 'Upload' }}
                                                    <input type="file" class="d-none" accept=".pdf,.jpg,.jpeg,.png" @change="pickFile(f.file, $event)" />
                                                </label>
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <label class="pp-label">Upload Logo</label>
                                            <div class="pp-logo">
                                                <span class="pp-logo__mark"><img v-if="logoPreview" :src="logoPreview" alt="Organization logo" /><template v-else>{{ initials }}</template></span>
                                                <span class="pp-file flex-grow-1">{{ files.logo || 'No logo uploaded' }}</span>
                                                <label class="pp-btn pp-btn--outline">
                                                    {{ files.logo ? 'Change' : 'Upload' }}
                                                    <input type="file" class="d-none" accept="image/*" @change="pickLogo" />
                                                </label>
                                            </div>
                                        </div>
                                    </div>

                                    <hr class="pp-divider" />
                                    <h3 class="pp-subtitle">Registered Address</h3>
                                    <div class="row g-3">
                                        <div class="col-md-8"><label class="pp-label">Registered Address</label><input v-model.trim="org.address" class="pp-input" /></div>
                                        <div class="col-md-4"><label class="pp-label">Landmark</label><input v-model.trim="org.landmark" class="pp-input" /></div>
                                        <div class="col-6 col-md-3"><label class="pp-label">City</label><input v-model.trim="org.city" class="pp-input" /></div>
                                        <div class="col-6 col-md-3"><label class="pp-label">State</label>
                                            <select v-model="org.state" class="pp-input"><option value="">Select</option><option v-for="s in STATES" :key="s">{{ s }}</option></select></div>
                                        <div class="col-6 col-md-3"><label class="pp-label">PIN Code</label><input v-model.trim="org.pincode" class="pp-input" inputmode="numeric" maxlength="6" /></div>
                                        <div class="col-6 col-md-3"><label class="pp-label">Country</label>
                                            <select v-model="org.country" class="pp-input"><option>India</option><option>Other</option></select></div>
                                    </div>
                                </fieldset>
                                <div v-if="editing.org" class="pp-actions"><button type="button" class="pp-btn pp-btn--solid" @click="saveSection('org')">Save</button></div>
                            </div>
                        </section>

                        <!-- 3. Documents Upload -->
                        <section class="pp-card">
                            <header class="pp-card__head">
                                <span class="pp-step" :class="{ 'pp-step--done': docsDone }"><i class="ti" :class="docsDone ? 'ti-check' : 'ti-point-filled'"></i></span>
                                <h2 class="pp-card__title">Documents Upload</h2>
                                <span class="pp-tag pp-tag--warn ms-auto">{{ docsUploaded }} of {{ DOCS.length }} uploaded</span>
                                <button type="button" class="pp-icon-btn pp-icon-btn--plain" :aria-label="open.docs ? 'Collapse' : 'Expand'" @click="open.docs = !open.docs"><i class="ti" :class="open.docs ? 'ti-chevron-up' : 'ti-chevron-down'"></i></button>
                            </header>
                            <div v-show="open.docs" class="pp-card__body py-1">
                                <div v-for="d in DOCS" :key="d.key" class="pp-doc">
                                    <div class="pp-doc__info">
                                        <div class="pp-doc__title">{{ d.label }} <b>*</b></div>
                                        <div class="pp-doc__hint">{{ files[d.key] || d.hint }}</div>
                                    </div>
                                    <select v-if="d.options" v-model="docTypes[d.key]" class="pp-input pp-doc__select" :aria-label="`${d.label} document type`">
                                        <option value="">Select document</option>
                                        <option v-for="o in d.options" :key="o">{{ o }}</option>
                                    </select>
                                    <span class="pp-tag" :class="files[d.key] ? 'pp-tag--ok' : 'pp-tag--warn'">{{ files[d.key] ? 'Uploaded' : 'Pending' }}</span>
                                    <label class="pp-btn" :class="files[d.key] ? 'pp-btn--outline' : 'pp-btn--solid'"
                                        :aria-disabled="!!d.options && !docTypes[d.key]"
                                        @click="d.options && !docTypes[d.key] && blockUpload($event, d.label)">
                                        {{ files[d.key] ? 'Change' : 'Upload' }}
                                        <input type="file" class="d-none" :accept="d.accept" @change="pickFile(d.key, $event)" />
                                    </label>
                                </div>
                                <p v-if="errors.docs" class="pp-error mb-3">{{ errors.docs }}</p>
                            </div>
                        </section>

                        <!-- 4. Pricing Structure (view only) -->
                        <section class="pp-card">
                            <header class="pp-card__head">
                                <span class="pp-step pp-step--rupee">₹</span>
                                <h2 class="pp-card__title">Pricing Structure</h2>
                                <span class="pp-tag pp-tag--brand ms-auto">Defined by GCC School</span>
                                <span class="pp-tag"><i class="ti ti-lock"></i> View only</span>
                            </header>
                            <div class="pp-card__body">
                                <p class="pp-text">GCC School defines this pricing structure for every admission you bring. You can view it here. Only GCC School can change it.</p>
                                <div class="pp-table-wrap">
                                    <table class="pp-table">
                                        <thead><tr><th>Programme</th><th>Qualification</th><th class="text-end">Payout per admission</th></tr></thead>
                                        <tbody>
                                            <tr v-for="p in PRICING" :key="p.code"><td class="fw-bold">{{ p.code }}</td><td>{{ p.qualification }}</td><td class="text-end pp-amount">{{ p.payout }}</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div class="row g-3 mt-1">
                                    <div v-for="t in pricingTerms" :key="t.label" class="col-6 col-md-4">
                                        <div class="pp-term"><span>{{ t.label }}</span><strong>{{ t.value }}</strong></div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    <!-- Sidebar -->
                    <aside class="col-lg-4 d-flex flex-column gap-4">
                        <div class="pp-card pp-side">
                            <div class="pp-side__head">
                                <div class="d-flex justify-content-between align-items-center">
                                    <strong>Profile Completeness</strong><span class="pp-side__pct">{{ completion }}%</span>
                                </div>
                                <div class="pp-progress"><span :style="{ width: completion + '%' }"></span></div>
                                <small>Complete your profile to unlock all features.</small>
                            </div>
                            <ul class="pp-checklist">
                                <li v-for="c in checklist" :key="c.label">
                                    <span class="pp-step" :class="{ 'pp-step--done': c.done }"><i class="ti" :class="c.done ? 'ti-check' : 'ti-point-filled'"></i></span>
                                    <span class="flex-grow-1">{{ c.label }}</span>
                                    <span class="pp-tag" :class="c.done ? (c.brand ? 'pp-tag--brand' : 'pp-tag--ok') : ''">{{ c.done ? c.doneText : 'Pending' }}</span>
                                </li>
                            </ul>
                            <button v-if="completion < 100" type="button" class="pp-side__cta" @click="goToNextStep">Finish Profile Now <i class="ti ti-arrow-right"></i></button>
                        </div>

                        <div class="pp-card pp-kit">
                            <button type="button" class="pp-kit__head" @click="open.kit = !open.kit">
                                Partner Starter Kit <i class="ti" :class="open.kit ? 'ti-chevron-up' : 'ti-chevron-down'"></i>
                            </button>
                            <div v-show="open.kit" class="p-3 d-flex flex-column gap-2">
                                <div class="pp-kit__item">
                                    <span class="pp-kit__thumb pp-kit__thumb--video"><i class="ti ti-player-play-filled"></i></span>
                                    <span><strong>GCC School Journey Overview</strong><small>1:54 mins</small></span>
                                </div>
                                <div class="pp-kit__item">
                                    <span class="pp-kit__thumb"><i class="ti ti-file-text"></i></span>
                                    <span><strong>Consultant and Teacher Onboarding Guide</strong><small>PDF</small></span>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
            <LayoutCopyRight />
        </template>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, watch } from 'vue'

/*
 * Profile page for non-student roles (admission consultant, teacher, ...).
 * Students keep using /myaccount; /myaccount sends any other role here.
 *
 * The backend has no partner-profile API yet, so the form is kept in
 * localStorage (DRAFT_KEY) and uploads only record the chosen file name.
 * Replace loadDraft/saveDraft with API calls once the endpoints exist.
 */

definePageMeta({ middleware: ['auth'] })

useHead({
    title: 'Partner Profile',
    meta: [{ name: 'robots', content: 'noindex, follow' }],
})

const DRAFT_KEY = 'gcc_partner_profile_draft'

const STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
    'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Madhya Pradesh',
    'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan',
    'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
]
const ORG_TYPES = ['Company', 'Partnership', 'Sole Proprietor']
const STATUTORY = [
    { key: 'gst', file: 'gst_file', label: 'GST/Sales Tax Number and upload certificate' },
    { key: 'pan', file: 'pan_file', label: 'PAN Number & upload' },
    { key: 'tan', file: 'tan_file', label: 'TAN Number & Upload' },
    { key: 'cin', file: 'cin_file', label: 'CIN Number and Upload Certificate of Incorporation' },
] as const
const ID_DOCS = ['Driving License', 'Passport', 'Aadhar Card', 'Voter Card', 'National ID Card']
const DOCS = [
    { key: 'profile', label: 'Profile Upload', hint: 'PDF or Word.', accept: '.pdf,.doc,.docx' },
    { key: 'photo', label: 'Passport Size Photo Upload', hint: 'JPG or PNG.', accept: 'image/*' },
    { key: 'identity', label: 'Identity Proof Upload', hint: 'Driving License, Passport, Aadhar Card, Voter Card or National ID Card', accept: '.pdf,image/*', options: ID_DOCS },
    { key: 'address', label: 'Address Proof Upload', hint: 'Driving License, Passport, Aadhar Card, Voter Card, National ID Card, Utility Bill or Rent Agreement', accept: '.pdf,image/*', options: [...ID_DOCS, 'Utility Bill', 'Rent Agreement'] },
    { key: 'tax', label: 'Tax Identification Upload', hint: 'PAN Card, SSN Card or Other Tax Identification Card', accept: '.pdf,image/*', options: ['PAN Card', 'SSN Card', 'Other Tax Identification Card'] },
]
const PRICING = [
    { code: 'AEUAP', qualification: 'US CPA', payout: '₹60,000' },
    { code: 'AEIAP', qualification: 'UK ACCA', payout: '₹45,000' },
    { code: 'AEUTP', qualification: 'US Enrolled Agent', payout: '₹30,000' },
]

const { userRole, userId, init: initAuth } = useAuth()

const isReady = ref(false)
const person = reactive({
    first_name: '', last_name: '', mobile: '', email: '', alt_email: '',
    address: '', landmark: '', city: '', state: '', pincode: '', country: 'India',
})
const org = reactive<Record<string, string>>({
    type: 'Company', legal_name: '', trade_name: '', email: '', website: '', office_phone: '',
    gst: '', pan: '', tan: '', cin: '', address: '', landmark: '', city: '', state: '', pincode: '', country: 'India',
})
const files = reactive<Record<string, string>>({})
const docTypes = reactive<Record<string, string>>({ identity: '', address: '', tax: '' })
const logoPreview = ref('')
const open = reactive({ person: true, org: true, docs: true, kit: true })
const editing = reactive({ person: false, org: false })
const errors = reactive({ person: '', docs: '' })

// Role names come from the login API (user_role). Show a readable label.
const roleLabel = computed(() => {
    const r = (userRole.value || '').toLowerCase().replace(/[_-]+/g, ' ').trim()
    // Preview mode shows students the consultant UI, so label them as consultants.
    if (!r || r === 'student') return PREVIEW_PARTNER_PROFILE ? 'Admission Consultant' : 'Partner'
    if (r.includes('consult')) return 'Admission Consultant'
    if (r.includes('teach')) return 'Teacher'
    return r.replace(/\b\w/g, (c) => c.toUpperCase())
})
const partnerId = computed(() => {
    const prefix = roleLabel.value.split(' ').map((w) => w[0]).join('').toUpperCase()
    return `GCC-${prefix}-${String(userId.value ?? 0).padStart(5, '0')}`
})
const fullName = computed(() => `${person.first_name} ${person.last_name}`.trim() || 'Partner')
const initials = computed(() => {
    const n = org.trade_name || org.legal_name || fullName.value
    return n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
})

const PERSON_REQUIRED = Object.keys(person) as (keyof typeof person)[]
const personDone = computed(() => PERSON_REQUIRED.every((k) => String(person[k]).trim() !== ''))
const orgDone = computed(() => !!(org.legal_name && org.email))
const docsUploaded = computed(() => DOCS.filter((d) => files[d.key]).length)
const docsDone = computed(() => docsUploaded.value === DOCS.length)

const checklist = computed(() => [
    { label: 'Authorised Person Details', done: personDone.value, doneText: 'Done' },
    { label: 'Organization Details', done: orgDone.value, doneText: 'Done' },
    { label: 'Documents Upload', done: docsDone.value, doneText: 'Done' },
    { label: 'Pricing Structure', done: true, doneText: 'Assigned', brand: true },
])
const completion = computed(() => {
    const done = checklist.value.filter((c) => c.done).length
    return Math.round((done / checklist.value.length) * 100)
})

const pricingTerms = computed(() => [
    { label: 'Applicable to', value: roleLabel.value },
    { label: 'Effective from', value: '01 Dec 2026' },
    { label: 'Defined by', value: 'GCC School Admin' },
    { label: 'Payout basis', value: 'Per admission' },
    { label: 'Payout due', value: 'After the first fee instalment is received' },
    { label: 'Taxes', value: 'GST and TDS as applicable' },
])

function validatePerson(): string {
    if (!personDone.value) return 'Please fill in all required fields.'
    if (!/^[6-9]\d{9}$/.test(person.mobile)) return 'Please enter a valid 10-digit mobile number.'
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email.test(person.email) || !email.test(person.alt_email)) return 'Please enter valid email addresses.'
    if (!/^\d{6}$/.test(person.pincode)) return 'Please enter a valid 6-digit PIN code.'
    return ''
}

function toggleEdit(section: 'person' | 'org') {
    editing[section] = !editing[section]
    if (editing[section]) open[section] = true
}

function saveSection(section: 'person' | 'org') {
    if (section === 'person') {
        errors.person = validatePerson()
        if (errors.person) return
    }
    editing[section] = false
    saveDraft()
}

function pickFile(key: string, e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (!file) return
    files[key] = file.name
    errors.docs = ''
    saveDraft()
}

function pickLogo(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (!file) return
    files.logo = file.name
    const reader = new FileReader()
    reader.onload = () => { logoPreview.value = String(reader.result || '') }
    reader.readAsDataURL(file)
}

function blockUpload(e: Event, label: string) {
    e.preventDefault()
    errors.docs = `Select the document type for ${label} first.`
}

function goToNextStep() {
    if (!personDone.value) { open.person = true; editing.person = true; return }
    if (!docsDone.value) { open.docs = true; return }
    open.org = true; editing.org = true
}

function saveDraft() {
    try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ person, org, files, docTypes }))
    } catch (err) {
        console.warn('[PartnerProfile] Could not save draft:', err)
    }
}

function loadDraft() {
    try {
        const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null')
        if (!draft) return false
        Object.assign(person, draft.person || {})
        Object.assign(org, draft.org || {})
        Object.assign(files, draft.files || {})
        Object.assign(docTypes, draft.docTypes || {})
        return true
    } catch {
        return false
    }
}

watch(docTypes, saveDraft)

onMounted(async () => {
    initAuth()
    // Students have their own profile page.
    if (!isPartnerRole(userRole.value)) {
        await navigateTo('/myaccount', { replace: true })
        return
    }
    if (!loadDraft()) {
        editing.person = true
    }
    isReady.value = true
})
</script>

<style scoped>
.partner-page { background: #F3F4F6; min-height: 100vh; }

/* Banner */
.pp-banner {
    border-radius: 20px;
    overflow: hidden;
    background: linear-gradient(90deg, #1A0B2E 0%, #4B0F57 60%, #872980 100%);
    color: #F5F3FF;
}
.pp-avatar { position: relative; width: 110px; height: 110px; flex-shrink: 0; }
.pp-avatar svg { position: absolute; inset: 0; transform: rotate(-90deg); }
.pp-avatar-inner {
    position: absolute; inset: 9px; border-radius: 50%; overflow: hidden;
    background: #4B1A45; display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 40px;
}
.pp-avatar-inner img { width: 100%; height: 100%; object-fit: cover; }
.pp-avatar-pill {
    position: absolute; bottom: -6px; left: 50%; transform: translateX(-50%);
    background: #fff; color: #872980; padding: 1px 12px; border-radius: 50px;
    font-size: 13px; font-weight: 800; box-shadow: 0 4px 10px rgba(0, 0, 0, .3);
}
.pp-name { color: #F5F3FF; font-size: 30px; font-weight: 800; letter-spacing: -.5px; margin-bottom: 8px; }
.pp-chip { padding: 4px 14px; border-radius: 50px; font-size: 13px; font-weight: 600; }
.pp-chip--solid { background: #8F037E; color: #fff; }
.pp-chip--outline { border: 1px solid rgba(255, 255, 255, .7); color: #fff; }
.pp-meta { font-size: 14px; font-weight: 500; }
.pp-meta i { margin-right: 4px; }
.pp-status {
    align-self: flex-start; padding: 6px 16px; border-radius: 50px; font-size: 13px; font-weight: 600;
    background: #9E800C; color: #FDFFF7;
}
.pp-status--done { background: #15803d; }

/* Cards */
.pp-card { background: #fff; border-radius: 16px; box-shadow: 0 1px 3px rgba(16, 24, 40, .06); overflow: hidden; }
.pp-card__head {
    display: flex; align-items: center; gap: 10px; padding: 18px 22px;
    border-bottom: 1px solid #F0F0F3;
}
.pp-card__title { font-size: 17px; font-weight: 700; color: #374151; margin: 0; }
.pp-card__body { padding: 22px; }
.pp-card fieldset { border: 0; padding: 0; margin: 0; min-width: 0; }

.pp-step {
    width: 24px; height: 24px; border-radius: 50%; flex-shrink: 0;
    display: inline-flex; align-items: center; justify-content: center;
    border: 1.5px solid #CBD5E1; color: #94A3B8; font-size: 13px;
}
.pp-step--done { border-color: #22C55E; color: #16A34A; background: #F0FDF4; }
.pp-step--rupee { border-color: #B13AFB; color: #872980; font-weight: 700; }

.pp-tag {
    display: inline-flex; align-items: center; gap: 4px; white-space: nowrap;
    padding: 3px 10px; border-radius: 6px; font-size: 12px; font-weight: 600;
    background: #F1F5F9; color: #475569;
}
.pp-tag--required { background: #FEF2F2; color: #DC2626; }
.pp-tag--warn { background: #FEF3C7; color: #B45309; }
.pp-tag--ok { background: #F0FDF4; color: #16A34A; }
.pp-tag--brand { background: #F5ECFB; color: #872980; }

.pp-icon-btn {
    width: 36px; height: 36px; border-radius: 10px; border: 1px solid #E5E7EB;
    background: #F9FAFB; color: #4B5563; display: inline-flex; align-items: center; justify-content: center;
}
.pp-icon-btn.active { border-color: #872980; color: #872980; background: #F5ECFB; }
.pp-icon-btn--plain { border-color: transparent; background: transparent; }

/* Form */
.pp-label { display: block; font-size: 13px; font-weight: 600; color: #374151; margin-bottom: 6px; }
.pp-label b { color: #DC2626; font-weight: 600; }
.pp-input {
    width: 100%; height: 42px; padding: 0 12px; font-size: 14px; color: #111827;
    background: #F8F9FA; border: 1px solid #E5E7EB; border-radius: 10px; outline: none;
}
.pp-input:focus { border-color: #8A2BE2; box-shadow: 0 0 0 3px rgba(138, 43, 226, .12); }
fieldset:disabled .pp-input { color: #374151; cursor: default; }
.pp-group { display: flex; }
.pp-group span {
    display: flex; align-items: center; padding: 0 12px; font-size: 14px; color: #6B7280;
    background: #fff; border: 1px solid #E5E7EB; border-right: 0; border-radius: 10px 0 0 10px;
}
.pp-group .pp-input { border-radius: 0 10px 10px 0; }

.pp-segment { display: inline-flex; background: #F1F5F9; border-radius: 10px; padding: 4px; flex-wrap: wrap; }
.pp-segment button {
    border: 0; background: transparent; padding: 8px 26px; border-radius: 8px;
    font-size: 14px; font-weight: 600; color: #4B5563;
}
.pp-segment button.active { background: #fff; color: #872980; box-shadow: 0 1px 3px rgba(0, 0, 0, .08); }

.pp-divider { margin: 24px 0 18px; border-color: #E5E7EB; opacity: 1; }
.pp-subtitle { font-size: 15px; font-weight: 700; color: #374151; margin-bottom: 14px; }
.pp-text { font-size: 14px; color: #374151; }
.pp-error { color: #DC2626; font-size: 13px; margin: 0; }
.pp-actions { display: flex; justify-content: flex-end; margin-top: 18px; }

.pp-file-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 8px; }
.pp-file { font-size: 13px; color: #4B5563; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pp-file--ok i { color: #16A34A; }
.pp-file--missing { color: #C2410C; font-weight: 600; }

.pp-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    min-width: 72px; height: 38px; padding: 0 16px; border-radius: 10px;
    font-size: 13px; font-weight: 700; cursor: pointer; white-space: nowrap; margin: 0;
}
.pp-btn--solid { background: #8F037E; color: #fff; border: 1px solid #8F037E; }
.pp-btn--solid:hover { background: #72226c; }
.pp-btn--outline { background: #fff; color: #111827; border: 1px solid #D1D5DB; }
.pp-btn--outline:hover { border-color: #872980; color: #872980; }
.pp-btn[aria-disabled="true"] { opacity: .6; }

.pp-logo {
    display: flex; align-items: center; gap: 12px; padding: 10px;
    border: 1px dashed #CBD5E1; border-radius: 10px;
}
.pp-logo__mark {
    width: 52px; height: 52px; border-radius: 8px; flex-shrink: 0; overflow: hidden;
    display: flex; align-items: center; justify-content: center;
    background: #5B1A8A; color: #fff; font-weight: 800; font-size: 18px;
}
.pp-logo__mark img { width: 100%; height: 100%; object-fit: cover; }

/* Documents */
.pp-doc { display: flex; align-items: center; gap: 12px; padding: 14px 0; border-bottom: 1px solid #F0F0F3; }
.pp-doc:last-of-type { border-bottom: 0; }
.pp-doc__info { flex: 1; min-width: 0; }
.pp-doc__title { font-size: 14px; font-weight: 700; color: #1F2937; }
.pp-doc__title b { color: #DC2626; }
.pp-doc__hint { font-size: 12.5px; color: #4B5563; }
.pp-doc__select { width: 160px; flex-shrink: 0; }

/* Pricing */
.pp-table-wrap { border: 1px solid #E5E7EB; border-radius: 10px; overflow-x: auto; }
.pp-table { width: 100%; font-size: 14px; border-collapse: collapse; }
.pp-table th { background: #F5F3FF; font-size: 13px; font-weight: 600; color: #374151; padding: 12px 14px; }
.pp-table td { padding: 12px 14px; border-top: 1px solid #F0F0F3; color: #374151; }
.pp-amount { color: #8F037E; font-weight: 800; }
.pp-term {
    height: 100%; padding: 12px 14px; border: 1px solid #E5E7EB; border-radius: 10px; background: #FAFAFB;
}
.pp-term span { display: block; font-size: 12px; font-weight: 600; color: #4B5563; }
.pp-term strong { display: block; font-size: 14px; color: #111827; }

/* Sidebar */
.pp-side__head { background: linear-gradient(135deg, #1A0B2E 0%, #30104A 100%); color: #fff; padding: 20px; }
.pp-side__head strong { font-size: 17px; }
.pp-side__pct { color: #D08CFF; font-size: 20px; font-weight: 800; }
.pp-progress { height: 6px; border-radius: 6px; background: rgba(255, 255, 255, .85); margin: 10px 0; overflow: hidden; }
.pp-progress span { display: block; height: 100%; background: #B13AFB; transition: width .6s ease; }
.pp-checklist { list-style: none; padding: 0; margin: 0; }
.pp-checklist li {
    display: flex; align-items: center; gap: 10px; padding: 12px 20px;
    border-bottom: 1px solid #F0F0F3; font-size: 14px; font-weight: 600; color: #374151;
}
.pp-side__cta {
    width: 100%; border: 0; padding: 14px; background: #F5ECFB; color: #872980;
    font-size: 14px; font-weight: 700;
}
.pp-kit__head {
    width: 100%; border: 0; display: flex; justify-content: space-between; align-items: center;
    padding: 16px 20px; background: #A23BAF; color: #fff; font-size: 16px; font-weight: 700;
}
.pp-kit__item {
    display: flex; align-items: center; gap: 12px; padding: 10px;
    border: 1px solid #E5E7EB; border-radius: 10px;
}
.pp-kit__item strong { display: block; font-size: 14px; color: #1F2937; }
.pp-kit__item small { color: #6B7280; }
.pp-kit__thumb {
    width: 58px; height: 40px; border-radius: 6px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center; background: #F5ECFB; color: #872980; font-size: 20px;
}
.pp-kit__thumb--video { background: linear-gradient(135deg, #1A0B2E, #5B1A8A); color: #fff; }

@media (max-width: 767.98px) {
    .pp-status { align-self: center; }
    .pp-doc { flex-wrap: wrap; }
    .pp-doc__info { flex-basis: 100%; }
    .pp-doc__select { flex: 1; width: auto; }
}
</style>
