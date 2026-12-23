<template>
    <div class="cons-page">
        <!-- Same header as the student profile (/myaccount) -->
        <LayoutProfileHeader />

        <main class="container-lg cons-main">
            <div v-if="loading" class="cons-loading">Loading your profile…</div>

            <template v-else>
                <div v-if="notice" class="cons-notice"><i class="ti ti-alert-circle"></i>{{ notice }}</div>

                <!-- Hero -->
                <section class="cons-hero">
                    <div class="cons-avatar" :style="{ '--pct': completeness + '%' }">
                        <div class="cons-avatar-inner">
                            <img v-if="person.image" :src="person.image" alt="" />
                            <i v-else class="ti ti-user"></i>
                        </div>
                        <span class="cons-avatar-pct">{{ completeness }}%</span>
                    </div>
                    <div class="cons-hero-info">
                        <h1>{{ fullName || person.email }}</h1>
                        <div class="cons-hero-tags">
                            <span class="cons-tag cons-tag--solid">Partner ID: {{ partnerId }}</span>
                            <span class="cons-tag cons-tag--outline">Admission Consultant</span>
                        </div>
                        <div class="cons-hero-meta">
                            <span v-if="person.email"><i class="ti ti-mail"></i>{{ person.email }}</span>
                            <span v-if="person.mobile"><i class="ti ti-phone"></i>{{ person.countryCode }} {{ person.mobile }}</span>
                            <span v-if="locationText"><i class="ti ti-map-pin"></i>{{ locationText }}</span>
                        </div>
                    </div>
                    <span class="cons-hero-status" :class="{ 'is-complete': completeness === 100 }">
                        {{ completeness === 100 ? 'Profile Complete' : 'Profile Incomplete' }}
                    </span>
                </section>

                <!-- Same 8/4 grid as the student profile -->
                <div class="row g-4 cons-grid">
                    <!-- Left column -->
                    <div class="col-lg-8 cons-col-main">
                        <!-- Authorised Person Details -->
                        <section id="cons-person" class="cons-card">
                            <header class="cons-card-head">
                                <span class="cons-step" :class="{ done: personDone }"><i class="ti ti-check"></i></span>
                                <h2>Authorised Person Details</h2>
                                <span class="cons-badge cons-badge--red">Required</span>
                                <button type="button" class="cons-chevron" :class="{ closed: !open.person }" aria-label="Toggle section" @click="open.person = !open.person"><i class="ti ti-chevron-up"></i></button>
                            </header>
                            <div v-show="open.person" class="cons-card-body">
                                <fieldset :disabled="busy" class="cons-fields">
                                    <div class="cons-row cons-row-3">
                                        <label class="cons-field"><span>First Name <b>*</b></span><input v-model.trim="person.firstName" type="text" /></label>
                                        <label class="cons-field"><span>Last Name <b>*</b></span><input v-model.trim="person.lastName" type="text" /></label>
                                        <label class="cons-field"><span>Mobile Number with Country Code <b>*</b></span>
                                            <div class="cons-phone"><input v-model.trim="person.countryCode" type="text" class="cons-cc" /><input v-model.trim="person.mobile" type="tel" /></div>
                                        </label>
                                    </div>
                                    <div class="cons-row cons-row-3">
                                        <label class="cons-field"><span>Email ID <b>*</b></span><input v-model.trim="person.email" type="email" readonly title="Email cannot be changed here" /></label>
                                        <label class="cons-field"><span>Alternate Email ID <b>*</b></span><input v-model.trim="person.altEmail" type="email" /></label>
                                    </div>
                                    <div class="cons-row cons-row-addr">
                                        <label class="cons-field"><span>Address <b>*</b></span><input v-model.trim="person.address" type="text" /></label>
                                        <label class="cons-field"><span>Landmark <b>*</b></span><input v-model.trim="person.landmark" type="text" /></label>
                                    </div>
                                    <div class="cons-row cons-row-4">
                                        <label class="cons-field"><span>City <b>*</b></span><input v-model.trim="person.city" type="text" /></label>
                                        <label class="cons-field"><span>State <b>*</b></span><input v-model.trim="person.state" type="text" /></label>
                                        <label class="cons-field"><span>PIN Code <b>*</b></span><input v-model.trim="person.pinCode" type="text" inputmode="numeric" /></label>
                                        <label class="cons-field"><span>Country <b>*</b></span><input v-model.trim="person.country" type="text" /></label>
                                    </div>
                                </fieldset>
                                <div class="cons-actions">
                                    <button type="button" class="cons-btn cons-btn--primary" :disabled="busy" @click="saveSection('person')">{{ savingSection === 'person' ? 'Saving…' : 'Save Details' }}</button>
                                </div>
                            </div>
                        </section>

                        <!-- Organization Details -->
                        <section id="cons-org" class="cons-card">
                            <header class="cons-card-head">
                                <span class="cons-step" :class="{ done: orgDone }"><i class="ti ti-check"></i></span>
                                <h2>Organization Details</h2>
                                <span class="cons-badge cons-badge--grey">Optional</span>
                                <button type="button" class="cons-chevron" :class="{ closed: !open.org }" aria-label="Toggle section" @click="open.org = !open.org"><i class="ti ti-chevron-up"></i></button>
                            </header>
                            <div v-show="open.org" class="cons-card-body">
                                <!-- Type tabs switch the statutory list below -->
                                <span class="cons-label">Type of Organization</span>
                                <div class="cons-segment" role="tablist">
                                    <button v-for="t in orgTypes" :key="t" type="button" role="tab" :aria-selected="org.type === t" :class="{ active: org.type === t }" @click="org.type = t">{{ t }}</button>
                                </div>
                                <fieldset :disabled="busy" class="cons-fields">
                                    <div class="cons-row cons-row-3">
                                        <label class="cons-field"><span>Legal Name of Organization</span><input v-model.trim="org.legalName" type="text" /></label>
                                        <label class="cons-field"><span>Trade Name/Brand Name</span><input v-model.trim="org.tradeName" type="text" /></label>
                                        <label class="cons-field"><span>Official Email ID</span><input v-model.trim="org.officialEmail" type="email" /></label>
                                    </div>
                                    <div class="cons-row cons-row-3">
                                        <label class="cons-field"><span>Website Link</span><input v-model.trim="org.website" type="text" /></label>
                                        <label class="cons-field"><span>Office Number with Country Code</span>
                                            <div class="cons-phone"><input v-model.trim="org.officeCC" type="text" class="cons-cc" /><input v-model.trim="org.officePhone" type="tel" /></div>
                                        </label>
                                    </div>
                                </fieldset>

                                <hr class="cons-divider" />
                                <h3 class="cons-subhead">Statutory details and documents</h3>
                                <!-- Which documents show depends on the Type of Organization (see statutoryByType) -->
                                <div class="cons-stat-grid">
                                    <div v-for="s in statutory" :key="s.key" class="cons-stat">
                                        <!-- Statutory detail (number) -->
                                        <label class="cons-field">
                                            <span>{{ s.number }}</span>
                                            <input v-if="s.field" v-model.trim="org[s.field]" type="text" :disabled="busy" />
                                            <input v-else type="text" disabled placeholder="Not available yet" />
                                        </label>
                                        <!-- Statutory document for that number -->
                                        <div class="cons-upload" :class="{ 'is-set': hasFile(s.docKey) }">
                                            <span class="cons-upload-icon"><i class="ti" :class="hasFile(s.docKey) ? 'ti-check' : 'ti-file'"></i></span>
                                            <div class="cons-upload-text">
                                                <strong>{{ s.doc }}</strong>
                                                <small :title="fileName(s.docKey)">{{ fileStatus(s.docKey) }}</small>
                                            </div>
                                            <div class="cons-upload-btns">
                                                <button v-if="hasFile(s.docKey)" type="button" class="cons-btn cons-btn--sm cons-btn--ghost" @click="viewDoc(s.docKey)">View</button>
                                                <button type="button" class="cons-btn cons-btn--sm" :disabled="busy" @click="pickFile(s.docKey)">{{ hasFile(s.docKey) ? 'Replace' : 'Upload' }}</button>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Organization Logo: every type -->
                                    <div class="cons-stat">
                                        <span class="cons-label">Organization Logo</span>
                                        <div class="cons-upload" :class="{ 'is-set': hasFile('logo') }">
                                            <span class="cons-upload-icon cons-upload-icon--logo">{{ logoInitials }}</span>
                                            <div class="cons-upload-text">
                                                <strong>Logo</strong>
                                                <small :title="fileName('logo')">{{ fileStatus('logo') }}</small>
                                            </div>
                                            <div class="cons-upload-btns">
                                                <button v-if="hasFile('logo')" type="button" class="cons-btn cons-btn--sm cons-btn--ghost" @click="viewDoc('logo')">View</button>
                                                <button type="button" class="cons-btn cons-btn--sm" :disabled="busy" @click="pickFile('logo')">{{ hasFile('logo') ? 'Replace' : 'Upload' }}</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <fieldset :disabled="busy" class="cons-fields">
                                    <hr class="cons-divider" />
                                    <h3 class="cons-subhead">Registered Address</h3>
                                    <div class="cons-row cons-row-addr">
                                        <label class="cons-field"><span>Registered Address</span><input v-model.trim="org.regAddress" type="text" /></label>
                                        <label class="cons-field"><span>Landmark</span><input v-model.trim="org.regLandmark" type="text" /></label>
                                    </div>
                                    <div class="cons-row cons-row-4">
                                        <label class="cons-field"><span>City</span><input v-model.trim="org.regCity" type="text" /></label>
                                        <label class="cons-field"><span>State</span><input v-model.trim="org.regState" type="text" /></label>
                                        <label class="cons-field"><span>PIN Code</span><input v-model.trim="org.regPinCode" type="text" inputmode="numeric" /></label>
                                        <label class="cons-field"><span>Country</span><input v-model.trim="org.regCountry" type="text" /></label>
                                    </div>
                                </fieldset>
                                <div class="cons-actions">
                                    <button type="button" class="cons-btn cons-btn--primary" :disabled="busy" @click="saveSection('org')">{{ savingSection === 'org' ? 'Saving…' : 'Save Organization' }}</button>
                                </div>
                            </div>
                        </section>

                        <!-- Documents Upload -->
                        <section id="cons-docs" class="cons-card">
                            <header class="cons-card-head">
                                <span class="cons-step" :class="{ done: docsDone, pending: !docsDone }"><i class="ti" :class="docsDone ? 'ti-check' : 'ti-point-filled'"></i></span>
                                <h2>Documents Upload</h2>
                                <span class="cons-badge" :class="docsDone ? 'cons-badge--green' : 'cons-badge--amber'">{{ docsUploaded }} of {{ documents.length }} uploaded</span>
                                <button type="button" class="cons-chevron" :class="{ closed: !open.docs }" aria-label="Toggle section" @click="open.docs = !open.docs"><i class="ti ti-chevron-up"></i></button>
                            </header>
                            <div v-show="open.docs" class="cons-card-body cons-docs">
                                <div v-for="d in documents" :key="d.key" class="cons-doc-row">
                                    <div class="cons-doc-info">
                                        <strong>{{ d.label }} <b>*</b></strong>
                                        <small>{{ fileName(d.key) || d.hint }}</small>
                                    </div>
                                    <span class="cons-badge" :class="docs[d.key] ? 'cons-badge--green' : files[d.key] ? 'cons-badge--purple' : 'cons-badge--amber'">{{ docs[d.key] && !files[d.key] ? 'Uploaded' : files[d.key] ? 'Ready to submit' : 'Pending' }}</span>
                                    <div class="cons-doc-btns">
                                        <button v-if="hasFile(d.key)" type="button" class="cons-btn cons-btn--outline" @click="viewDoc(d.key)">View</button>
                                        <button type="button" class="cons-btn" :class="hasFile(d.key) ? 'cons-btn--outline' : 'cons-btn--primary'" :disabled="busy" @click="pickFile(d.key)">
                                            {{ hasFile(d.key) ? 'Replace' : 'Upload' }}
                                        </button>
                                    </div>
                                </div>
                                <div class="cons-actions">
                                    <button type="button" class="cons-btn cons-btn--primary" :disabled="busy" @click="saveSection('docs')">{{ savingSection === 'docs' ? 'Saving…' : 'Save Documents' }}</button>
                                </div>
                            </div>
                        </section>

                        <!-- Pricing Structure -->
                        <section id="cons-pricing" class="cons-card">
                            <header class="cons-card-head">
                                <span class="cons-step cons-step--rupee">₹</span>
                                <h2>Pricing Structure</h2>
                                <span class="cons-badge cons-badge--purple">Defined by GCC School</span>
                                <span class="cons-badge cons-badge--grey"><i class="ti ti-lock"></i> View only</span>
                            </header>
                            <div class="cons-card-body">
                                <p class="cons-note">GCC School defines this pricing structure for every admission you bring. You can view it here. Only GCC School can change it.</p>
                                <div class="cons-table-wrap">
                                    <table class="cons-table">
                                        <thead>
                                            <tr><th>Programme</th><th>Qualification</th><th class="num">Payout per admission</th></tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="p in pricing" :key="p.programme">
                                                <td><strong>{{ p.programme }}</strong></td>
                                                <td>{{ p.qualification }}</td>
                                                <td class="num cons-amount">{{ p.payout }}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div class="cons-terms">
                                    <div v-for="t in pricingTerms" :key="t.label" class="cons-term">
                                        <small>{{ t.label }}</small>
                                        <strong>{{ t.value }}</strong>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <!-- One submit for the whole profile: all fields and all chosen files in one request -->
                        <div class="cons-submit-bar">
                            <p>{{ pendingCount ? `${pendingCount} file(s) ready to upload. ` : '' }}Review your details, then submit the whole profile.</p>
                            <button type="button" class="cons-btn cons-btn--primary" :disabled="busy" @click="submitProfile">
                                {{ submitting ? 'Submitting…' : 'Submit Profile' }}
                            </button>
                        </div>
                    </div>

                    <!-- Right column -->
                    <aside class="col-lg-4">
                        <div class="cons-col-side">
                        <section class="cons-side-card">
                            <div class="cons-progress-head">
                                <div class="cons-progress-title"><span>Profile Completeness</span><strong>{{ completeness }}%</strong></div>
                                <div class="cons-progress-bar"><span :style="{ width: completeness + '%' }"></span></div>
                                <p>Complete your profile to unlock all features.</p>
                            </div>
                            <ul class="cons-checklist">
                                <li v-for="c in checklist" :key="c.label">
                                    <span class="cons-step" :class="{ done: c.done, pending: !c.done }"><i class="ti" :class="c.done ? 'ti-check' : 'ti-point-filled'"></i></span>
                                    <span class="cons-check-label">{{ c.label }}</span>
                                    <span class="cons-badge" :class="c.badgeClass">{{ c.status }}</span>
                                </li>
                            </ul>
                            <button type="button" class="cons-finish" @click="goToFirstPending">Finish Profile Now <i class="ti ti-arrow-right"></i></button>
                        </section>

                        <section class="cons-side-card">
                            <button type="button" class="cons-kit-head" @click="open.kit = !open.kit">
                                <span>Partner Starter Kit</span>
                                <i class="ti ti-chevron-up" :class="{ closed: !open.kit }"></i>
                            </button>
                            <div v-show="open.kit" class="cons-kit-body">
                                <div class="cons-kit-item">
                                    <span class="cons-kit-thumb cons-kit-thumb--video"><i class="ti ti-player-play-filled"></i></span>
                                    <div><strong>GCC School Journey Overview</strong><small>1:54 mins</small></div>
                                </div>
                                <div class="cons-kit-item">
                                    <span class="cons-kit-thumb"><i class="ti ti-file"></i></span>
                                    <div><strong>Consultant and Teacher Onboarding Guide</strong><small>PDF</small></div>
                                </div>
                            </div>
                        </section>
                        </div>
                    </aside>
                </div>
            </template>
        </main>

        <LayoutMainFooter hide-cta />

        <input ref="fileInput" type="file" hidden accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" @change="onFileChosen" />
        <div v-if="toast" class="cons-toast">{{ toast }}</div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import heroBg from '@/assets/img/heros/hero_bg.svg'

// Default layout, like /myaccount: it provides the help modal that LayoutProfileHeader opens.
definePageMeta({
    middleware: ['auth'],
})

useHead({
    title: 'Consultant Profile',
    meta: [{ name: 'robots', content: 'noindex, follow' }],
})

const config = useRuntimeConfig()
const { userId, userRole, init: initAuth, getAccessToken } = useAuth()

// Partner Profile API (PARTNER_PROFILE_API.pdf). The partner is the logged-in user; email is sent too (the backend uses the login email).
const PROFILE_URL = `${config.public.apiBase}/api/students/consultant/profile/`

const loading = ref(true)
const toast = ref('')
const notice = ref('')

const open = reactive({ person: true, org: true, docs: true, kit: true })

const person = reactive({
    firstName: '', lastName: '', countryCode: '+91', mobile: '',
    email: '', altEmail: '', address: '', landmark: '',
    city: '', state: '', pinCode: '', country: '', image: null as string | null,
})

// Tab label <-> API orgType value
const orgTypeValues: Record<string, string> = { 'Company': 'company', 'Partnership': 'partnership', 'Sole Proprietorship': 'sole_proprietor' }
const orgTypes = Object.keys(orgTypeValues)
// Keys match the API field names, except type (tab label) and officeCC (country code part of officePhone).
const org = reactive<Record<string, string>>({
    type: 'Company', legalName: '', tradeName: '', officialEmail: '', website: '',
    officeCC: '+91', officePhone: '', gstNumber: '', panNumber: '', tanNumber: '', cinNumber: '',
    regAddress: '', regLandmark: '', regCity: '', regState: '', regPinCode: '', regCountry: '',
})

// Statutory details and documents per Type of Organization (spec sheet).
// field = API number field (null: the API has none yet), docKey = API document type.
// Registered Address and Organization Logo are shown for every type below this list.
type StatutoryItem = { key: string; number: string; doc: string; field: string | null; docKey: string }
const GST: StatutoryItem = { key: 'gst', number: 'GST / Sales Tax Number', doc: 'GST Registration Certificate', field: 'gstNumber', docKey: 'gst' }
const PAN: StatutoryItem = { key: 'pan', number: 'PAN Number', doc: 'PAN Card / PAN Document', field: 'panNumber', docKey: 'pan' }
const TAN: StatutoryItem = { key: 'tan', number: 'TAN Number', doc: 'TAN Certificate', field: 'tanNumber', docKey: 'tan' }
const statutoryByType: Record<string, StatutoryItem[]> = {
    'Company': [
        GST, PAN, TAN,
        { key: 'cin', number: 'CIN Number', doc: 'Certificate of Incorporation', field: 'cinNumber', docKey: 'incorporation' },
    ],
    'Partnership': [
        GST, PAN, TAN,
        // TODO: the API has no partnership registration number field yet; only the certificate is saved.
        { key: 'partnershipReg', number: 'Partnership Registration Number', doc: 'Partnership Registration Certificate', field: null, docKey: 'partnership_deed' },
    ],
    'Sole Proprietorship': [GST, TAN],
}
const statutory = computed(() => statutoryByType[org.type] ?? statutoryByType['Company'])

// Authorised Person documents; keys are the API document types.
const documents = [
    { key: 'partner_profile', label: 'Profile Upload', hint: 'PDF or Word.' },
    { key: 'photo', label: 'Passport Size Photo Upload', hint: 'JPG or PNG.' },
    { key: 'id_proof', label: 'Identity Proof Upload', hint: 'Driving License, Passport, Aadhar Card, Voter Card or National ID Card' },
    { key: 'address_proof', label: 'Address Proof Upload', hint: 'Driving License, Passport, Aadhar Card, Voter Card, National ID Card, Utility Bill or Rent Agreement' },
    { key: 'tax_id', label: 'Tax Identification Upload', hint: 'PAN Card, SSN Card or Other Tax Identification Card' },
]

// Latest uploaded file per document type, as the API returns it (null = none).
type DocMeta = { id: string; type: string; label: string; fileName: string; contentType: string; size: number; uploadedAt: string; url: string }
const docs = reactive<Record<string, DocMeta | null>>({})
// Files chosen on this page, sent with Submit Profile. Keys are the API document types.
const files = reactive<Record<string, File | null>>({})
const pendingCount = computed(() => Object.values(files).filter(Boolean).length)
const hasFile = (key: string) => !!(files[key] || docs[key])
const fileName = (key: string) => files[key]?.name || docs[key]?.fileName || ''
const fileStatus = (key: string) => files[key] ? `${files[key]!.name} · not saved yet` : docs[key]?.fileName || 'Not uploaded · PDF, JPG, PNG or Word, up to 50 MB'
const leadNo = ref('')

// Pricing is defined by GCC School and is read-only for the consultant.
const pricing = [
    { programme: 'AEUAP', qualification: 'US CPA', payout: '₹60,000' },
    { programme: 'AEIAP', qualification: 'UK ACCA', payout: '₹45,000' },
    { programme: 'AEUTP', qualification: 'US Enrolled Agent', payout: '₹30,000' },
]
const pricingTerms = [
    { label: 'Applicable to', value: 'Admission Consultant' },
    { label: 'Effective from', value: '01 Dec 2026' },
    { label: 'Defined by', value: 'GCC School Admin' },
    { label: 'Payout basis', value: 'Per admission' },
    { label: 'Payout due', value: 'After the first fee instalment is received' },
    { label: 'Taxes', value: 'GST and TDS as applicable' },
]

// --- Derived state ---
const fullName = computed(() => [person.firstName, person.lastName].filter(Boolean).join(' '))
const locationText = computed(() => [person.city, person.state].filter(Boolean).join(', '))
const partnerId = computed(() => leadNo.value || `GCC-AC-${new Date().getFullYear()}-${String(userId.value ?? 0).padStart(5, '0')}`)
const logoInitials = computed(() => {
    const name = org.tradeName || org.legalName || fullName.value
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]?.toUpperCase()).join('') || 'GC'
})

const personRequired = ['firstName', 'lastName', 'mobile', 'email', 'altEmail', 'address', 'landmark', 'city', 'state', 'pinCode', 'country'] as const
const personDone = computed(() => personRequired.every(k => !!person[k]))
const orgDone = computed(() => !!org.legalName)
const docsUploaded = computed(() => documents.filter(d => hasFile(d.key)).length)
const docsDone = computed(() => docsUploaded.value === documents.length)

const checklist = computed(() => [
    { label: 'Authorised Person Details', done: personDone.value, status: personDone.value ? 'Done' : 'Pending', badgeClass: personDone.value ? 'cons-badge--green' : 'cons-badge--amber', target: 'cons-person' },
    { label: 'Organization Details', done: orgDone.value, status: orgDone.value ? 'Done' : 'Pending', badgeClass: orgDone.value ? 'cons-badge--green' : 'cons-badge--amber', target: 'cons-org' },
    { label: 'Documents Upload', done: docsDone.value, status: docsDone.value ? 'Done' : 'Pending', badgeClass: docsDone.value ? 'cons-badge--green' : 'cons-badge--amber', target: 'cons-docs' },
    { label: 'Pricing Structure', done: true, status: 'Assigned', badgeClass: 'cons-badge--purple', target: 'cons-pricing' },
])

const completeness = computed(() => {
    const items = checklist.value
    return Math.round((items.filter(i => i.done).length / items.length) * 100)
})

// --- API helpers ---
function authHeaders() {
    return { Authorization: `Bearer ${getAccessToken()}` }
}

// "+91 98111 00022" -> ['+91', '98111 00022']
function splitPhone(value: string | null | undefined, fallbackCC: string): [string, string] {
    const v = (value || '').trim()
    const m = v.match(/^(\+\d{1,4})[\s-]*(.*)$/)
    return m ? [m[1], m[2]] : [fallbackCC, v]
}
function joinPhone(cc: string, number: string) {
    return number ? `${cc} ${number}`.trim() : ''
}

// Show a message from an API error: per-field errors, or the message/detail text.
function errorText(err: any): string {
    const body = err?.data
    const fieldErrors = body?.data?.errors
    if (fieldErrors && typeof fieldErrors === 'object') {
        return Object.entries(fieldErrors).map(([k, v]) => `${k}: ${v}`).join(' · ')
    }
    if (err?.status === 401) return 'Your session has expired. Please log in again.'
    return body?.message || body?.detail || 'Something went wrong. Please try again.'
}

function applyProfile(d: any) {
    leadNo.value = d.leadNo || ''
    const p = d.authorisedPerson ?? {}
    const [cc, mobile] = splitPhone(p.mobile, person.countryCode)
    Object.assign(person, {
        firstName: p.firstName || '', lastName: p.lastName || '',
        countryCode: cc, mobile,
        email: p.email || '', altEmail: p.altEmail || '',
        address: p.address || '', landmark: p.landmark || '',
        city: p.city || '', state: p.state || '', pinCode: p.pinCode || '', country: p.country || '',
    })

    const o = d.organization ?? {}
    const [officeCC, officePhone] = splitPhone(o.officePhone, org.officeCC)
    const typeLabel = orgTypes.find(t => orgTypeValues[t] === o.orgType) ?? org.type
    Object.assign(org, {
        type: typeLabel,
        legalName: o.legalName || '', tradeName: o.tradeName || '', officialEmail: o.officialEmail || '', website: o.website || '',
        officeCC, officePhone,
        gstNumber: o.gstNumber || '', panNumber: o.panNumber || '', tanNumber: o.tanNumber || '', cinNumber: o.cinNumber || '',
        regAddress: o.regAddress || '', regLandmark: o.regLandmark || '', regCity: o.regCity || '',
        regState: o.regState || '', regPinCode: o.regPinCode || '', regCountry: o.regCountry || '',
    })

    for (const k of Object.keys(docs)) delete docs[k]
    Object.assign(docs, p.documents ?? {}, o.documents ?? {})
    loadPhoto()
}

// Document links need the login token, so the photo is fetched and shown as a blob.
async function fetchDocBlob(doc: DocMeta): Promise<Blob | null> {
    const res = await fetch(doc.url, { headers: authHeaders() })
    return res.ok ? await res.blob() : null
}
async function loadPhoto() {
    if (person.image) URL.revokeObjectURL(person.image)
    person.image = null
    const photo = docs.photo
    if (!photo || !photo.contentType?.startsWith('image/')) return
    try {
        const blob = await fetchDocBlob(photo)
        if (blob) person.image = URL.createObjectURL(blob)
    } catch (err) {
        console.error('[ConsultantProfile] Failed to load photo:', err)
    }
}

async function viewDoc(key: string) {
    const local = files[key]
    if (local) {
        window.open(URL.createObjectURL(local), '_blank')
        return
    }
    const doc = docs[key]
    if (!doc) return
    // Open the tab now (inside the click) so pop-up blockers allow it, then load the file into it.
    const win = window.open('', '_blank')
    try {
        const blob = await fetchDocBlob(doc)
        if (!blob) throw new Error('not ok')
        const url = URL.createObjectURL(blob)
        if (win) win.location.href = url
        else window.open(url, '_blank')
    } catch {
        win?.close()
        showToast('Could not open the document. Please try again.')
    }
}

// --- Actions ---
const fileInput = ref<HTMLInputElement | null>(null)
let pendingKey = ''
function pickFile(key: string) {
    pendingKey = key
    fileInput.value?.click()
}
function onFileChosen(e: Event) {
    const input = e.target as HTMLInputElement
    const file = input.files?.[0]
    const key = pendingKey
    input.value = ''
    pendingKey = ''
    if (!file || !key) return
    if (file.size > 50 * 1024 * 1024) {
        showToast('Files can be up to 50 MB.')
        return
    }
    // Kept on the page until Submit Profile; choosing again replaces it.
    files[key] = file
}

type Section = 'person' | 'org' | 'docs'

// Fields and files of one section, as the API names them.
function sectionPayload(section: Section): { fields: Record<string, string>; fileKeys: string[] } {
    if (section === 'person') {
        return {
            fields: {
                firstName: person.firstName, lastName: person.lastName,
                mobile: joinPhone(person.countryCode, person.mobile),
                email: person.email,
                altEmail: person.altEmail, address: person.address, landmark: person.landmark,
                city: person.city, state: person.state, pinCode: person.pinCode, country: person.country,
            },
            fileKeys: [],
        }
    }
    if (section === 'org') {
        return {
            fields: {
                orgType: orgTypeValues[org.type] ?? '',
                legalName: org.legalName, tradeName: org.tradeName, officialEmail: org.officialEmail, website: org.website,
                officePhone: joinPhone(org.officeCC, org.officePhone),
                gstNumber: org.gstNumber, tanNumber: org.tanNumber,
                // PAN is kept only for Company and Partnership, CIN only for Company.
                ...(org.type !== 'Sole Proprietorship' ? { panNumber: org.panNumber } : {}),
                ...(org.type === 'Company' ? { cinNumber: org.cinNumber } : {}),
                regAddress: org.regAddress, regLandmark: org.regLandmark, regCity: org.regCity,
                regState: org.regState, regPinCode: org.regPinCode, regCountry: org.regCountry,
            },
            // Only documents that belong to the selected organization type.
            fileKeys: [...statutory.value.map(s => s.docKey), 'logo'],
        }
    }
    return { fields: {}, fileKeys: documents.map(d => d.key) }
}

// Send sections to POST /api/students/consultant/profile/ as one multipart request.
// The API keeps stored values for missing or empty fields, so empty fields are left out.
async function sendSections(sections: Section[]) {
    const form = new FormData()
    const sentFiles: string[] = []
    for (const section of sections) {
        const { fields, fileKeys } = sectionPayload(section)
        for (const [k, v] of Object.entries(fields)) if (v) form.append(k, v)
        for (const k of fileKeys) {
            const f = files[k]
            if (f) { form.append(k, f); sentFiles.push(k) }
        }
    }
    if (![...form.keys()].length) {
        showToast('Nothing to save yet.')
        return false
    }
    const res: any = await $fetch(PROFILE_URL, { method: 'POST', headers: authHeaders(), body: form })
    // Files of other sections stay on the page until their section is saved.
    for (const k of sentFiles) delete files[k]
    if (res?.data) applyProfile(res.data)
    return true
}

const submitting = ref(false)
const savingSection = ref<Section | ''>('')
const busy = computed(() => submitting.value || !!savingSection.value)

// Save one section on its own.
async function saveSection(section: Section) {
    savingSection.value = section
    try {
        if (await sendSections([section])) showToast('Saved.')
    } catch (err) {
        showToast(errorText(err))
    } finally {
        savingSection.value = ''
    }
}

// Submit the whole profile in one request: every filled field and every chosen file.
async function submitProfile() {
    submitting.value = true
    try {
        if (await sendSections(['person', 'org', 'docs'])) showToast('Profile submitted.')
    } catch (err) {
        showToast(errorText(err))
    } finally {
        submitting.value = false
    }
}

function goToFirstPending() {
    const next = checklist.value.find(c => !c.done)
    document.getElementById(next?.target ?? 'cons-person')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function showToast(msg: string) {
    toast.value = msg
    setTimeout(() => { toast.value = '' }, 4000)
}

// Fallback when the partner has no CRM record yet: show the login account details.
async function loadAccountDetails() {
    if (userId.value == null) return
    try {
        const res: any = await $fetch(`${config.public.apiBase}/api/users/view-admin-detail/${userId.value}`, { headers: authHeaders() })
        const d = res?.data ?? {}
        Object.assign(person, { firstName: d.first_name || '', lastName: d.last_name || '', email: d.email || '', mobile: d.phone1 || '' })
    } catch (err) {
        console.error('[ConsultantProfile] Failed to load account details:', err)
    }
}

async function loadProfile() {
    if (!getAccessToken()) return
    try {
        const res: any = await $fetch(PROFILE_URL, { headers: authHeaders() })
        applyProfile(res?.data ?? {})
    } catch (err: any) {
        if (err?.status === 404) {
            notice.value = 'Your partner record is not set up yet, so changes cannot be saved. Please contact GCC School.'
        } else {
            notice.value = errorText(err)
        }
        await loadAccountDetails()
    }
}

onMounted(async () => {
    initAuth()
    if (userRole.value !== 'Consultant') {
        await navigateTo('/myaccount', { replace: true })
        return
    }
    await loadProfile()
    loading.value = false
})

onBeforeUnmount(() => {
    if (person.image) URL.revokeObjectURL(person.image)
})
</script>

<style scoped lang="scss">
$ink: #111118;
$muted: #6b7280;
$line: #e9e7ee;
$field: #f7f7fa;
$brand: #8a0f7d;
$brand-dark: #2a0a26;
$brand-soft: #f6ecf5;
$green: #15803d;
$green-soft: #e8f7ee;
$amber: #92400e;
$amber-soft: #fdf3d8;
$red: #b42318;
$red-soft: #fdecec;

.cons-page {
    min-height: 100vh;
    background: #F3F4F6;
    color: $ink;
}

.cons-main { padding-top: 24px; padding-bottom: 40px; }
.cons-loading { padding: 80px 0; text-align: center; color: $muted; }

/* Hero: same look as the student profile banner */
.cons-hero {
    position: relative;
    display: flex;
    align-items: center;
    gap: 24px;
    min-height: 200px;
    padding: 24px 32px;
    border-radius: 20px;
    color: #fff;
    background: linear-gradient(90deg, #1A0B2E 0%, #30104A 100%);
    overflow: hidden;
    > * { position: relative; z-index: 1; }
    &::after {
        content: '';
        position: absolute;
        inset: 0;
        background-image: v-bind('`url(${heroBg})`');
        background-position: center;
        opacity: 0.15;
        pointer-events: none;
    }
}
.cons-avatar {
    position: relative;
    flex: none;
    width: 130px; height: 130px;
    border-radius: 50%;
    padding: 8px;
    background: conic-gradient(#b14ad8 var(--pct), rgba(255, 255, 255, .15) 0);
}
.cons-avatar-inner {
    width: 100%; height: 100%;
    border-radius: 50%;
    background: #4a1043;
    display: grid; place-items: center;
    overflow: hidden;
    font-size: 44px;
    img { width: 100%; height: 100%; object-fit: cover; }
}
.cons-avatar-pct {
    position: absolute; left: 50%; bottom: -6px;
    transform: translateX(-50%);
    background: #fff; color: $brand;
    font-size: 11px; font-weight: 700;
    padding: 1px 8px; border-radius: 999px;
}
.cons-hero-info h1 { font-size: 32px; font-weight: 700; margin: 0 0 8px; color: #fff; }
.cons-hero-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
.cons-tag {
    font-size: 12px; font-weight: 600;
    padding: 4px 12px; border-radius: 999px;
    &--solid { background: $brand; border: 1px solid #b21aa3; }
    &--outline { border: 1px solid rgba(255, 255, 255, .7); }
}
.cons-hero-meta {
    display: flex; flex-wrap: wrap; gap: 6px 22px;
    font-size: 13px; font-weight: 500;
    i { margin-right: 6px; }
}
.cons-hero-status {
    position: absolute !important; top: 24px; right: 32px;
    background: #8a6d00; color: #fff;
    font-size: 12px; font-weight: 600;
    padding: 5px 12px; border-radius: 999px;
    &.is-complete { background: $green; }
}

/* Grid: Bootstrap row g-4 / col-lg-8 / col-lg-4, like the student profile */
.cons-grid { margin-top: 0; padding-top: 24px; }
.cons-col-main { display: flex; flex-direction: column; gap: 24px; }
.cons-col-side { display: flex; flex-direction: column; gap: 24px; position: sticky; top: 90px; }

/* Cards */
.cons-card {
    background: #fff;
    border-radius: 12px;
    border: 1px solid $line;
    scroll-margin-top: 16px;
}
.cons-card-head {
    display: flex; align-items: center; gap: 10px;
    padding: 16px 22px;
    border-bottom: 1px solid $line;
    h2 { flex: 1; margin: 0; font-size: 16px; font-weight: 700; color: #374151; }
}
.cons-card-body { padding: 20px 32px 24px; }

.cons-step {
    flex: none;
    width: 24px; height: 24px;
    border-radius: 50%;
    display: grid; place-items: center;
    font-size: 13px;
    border: 1.5px solid #cbd5e1; color: #94a3b8;
    &.done { border-color: #34c27a; color: #16a34a; background: $green-soft; }
    &.pending { border-color: #cbd5e1; color: #94a3b8; background: #fff; }
    &--rupee { border-color: #c084fc; color: $brand; font-weight: 700; font-size: 12px; }
}

.cons-badge {
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 11px; font-weight: 600;
    padding: 3px 9px; border-radius: 6px;
    white-space: nowrap;
    &--red { background: $red-soft; color: $red; }
    &--grey { background: #f1f2f5; color: #4b5563; }
    &--green { background: $green-soft; color: $green; }
    &--amber { background: $amber-soft; color: $amber; }
    &--purple { background: $brand-soft; color: $brand; }
}

.cons-square-btn, .cons-chevron {
    width: 34px; height: 34px;
    display: grid; place-items: center;
    border-radius: 8px; cursor: pointer;
    background: #fff; color: #4b5563;
    font-size: 16px;
}
.cons-square-btn { border: 1px solid $line; &:hover { background: $field; } }
.cons-chevron {
    border: 0;
    i { transition: transform .2s; }
    &.closed i { transform: rotate(180deg); }
}

/* Fields */
.cons-fields { border: 0; padding: 0; margin: 0; min-width: 0; }
.cons-row { display: grid; gap: 14px 16px; margin-bottom: 14px; }
.cons-row-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.cons-row-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.cons-row-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.cons-row-addr { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }

.cons-field {
    display: flex; flex-direction: column; gap: 6px; margin: 0;
    > span, .cons-label { font-size: 12px; font-weight: 600; color: #374151; }
    b { color: #dc2626; font-weight: 600; }
}
.cons-label { display: block; font-size: 12px; font-weight: 600; color: #374151; margin-bottom: 6px; }

.cons-field input {
    width: 100%;
    height: 40px;
    border: 1px solid $line;
    border-radius: 6px;
    background: $field;
    padding: 0 12px;
    font-size: 13px;
    color: $ink;
    outline: none;
    &:focus { border-color: $brand; background: #fff; }
}
fieldset:disabled input { cursor: default; }
fieldset:not(:disabled) input { background: #fff; }

.cons-phone {
    display: flex;
    input { border-radius: 0 6px 6px 0; }
    .cons-cc { width: 52px; flex: none; border-radius: 6px 0 0 6px; border-right: 0; text-align: center; padding: 0 4px; }
}

.cons-segment {
    display: inline-flex;
    background: #f1f2f5;
    border-radius: 8px;
    padding: 4px;
    margin-bottom: 16px;
    button {
        border: 0; background: transparent;
        min-width: 136px; height: 36px;
        border-radius: 6px;
        font-size: 13px; font-weight: 600; color: #4b5563;
        cursor: pointer;
        &.active { background: #fff; color: $brand; box-shadow: 0 1px 2px rgba(0, 0, 0, .08); }
    }
}
fieldset:disabled .cons-segment button { cursor: default; }

.cons-divider { border: 0; border-top: 1px solid $line; margin: 18px 0; }
.cons-subhead { font-size: 13px; font-weight: 700; color: #374151; margin: 0 0 14px; }

.cons-field input:disabled { cursor: not-allowed; color: $muted; }

/* Statutory number + its document */
.cons-stat-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 16px;
}
.cons-stat { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.cons-stat input:not(:disabled) { background: #fff; }
.cons-upload {
    display: flex; align-items: center; gap: 10px;
    min-width: 0;
    padding: 10px 12px;
    border: 1px dashed #d4d4dc;
    border-radius: 8px;
    background: #fafafc;
    &.is-set { border-style: solid; border-color: #cfe9d8; background: #f5fbf7; }
}
.cons-upload-icon {
    flex: none;
    width: 34px; height: 34px;
    border-radius: 8px;
    display: grid; place-items: center;
    background: #fff; border: 1px solid $line;
    color: $muted; font-size: 16px;
    .is-set & { color: #16a34a; border-color: #cfe9d8; }
    &--logo { background: #4c1373; border-color: #4c1373; color: #fff; font-size: 13px; font-weight: 700; .is-set & { color: #fff; border-color: #4c1373; } }
}
.cons-upload-text {
    flex: 1; min-width: 0;
    display: flex; flex-direction: column; gap: 2px;
    strong { font-size: 12.5px; font-weight: 600; color: #374151; line-height: 1.3; }
    small { font-size: 11.5px; color: $muted; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
}
.cons-upload-btns { flex: none; display: flex; gap: 6px; }

/* Buttons. Upload/View inside Organization Details work only in edit mode (disabled fieldset). */
.cons-btn {
    height: 40px;
    padding: 0 18px;
    border-radius: 6px;
    font-size: 13px; font-weight: 600;
    cursor: pointer;
    border: 1px solid #d4d4dc;
    background: #fff; color: $ink;
    white-space: nowrap;
    &--sm { height: 32px; padding: 0 12px; font-size: 12px; }
    &--primary { background: $brand; border-color: $brand; color: #fff; &:hover { background: #730c68; } }
    &--outline { background: #fff; }
    &--ghost { border-color: transparent; background: transparent; color: $brand; &:hover { background: $brand-soft; } }
}
.cons-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 16px; padding-top: 16px; border-top: 1px solid $line; }

/* Documents */
.cons-docs { padding-top: 6px; padding-bottom: 6px; }
.cons-docs .cons-actions { border-top: 0; margin-top: 0; padding-bottom: 10px; }
.cons-doc-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    align-items: center;
    gap: 12px;
    padding: 14px 0;
    border-bottom: 1px solid $line;
    &:last-child { border-bottom: 0; }
    .cons-badge { justify-self: end; }
}
.cons-doc-btns { display: flex; gap: 8px; justify-content: flex-end; }
.cons-submit-bar {
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
    padding: 16px 20px;
    border: 1px solid $line;
    border-radius: 16px;
    background: #fff;
    p { margin: 0; font-size: 13px; color: $muted; }
    .cons-btn { flex: none; padding-left: 24px; padding-right: 24px; }
    @media (max-width: 575px) { flex-direction: column; align-items: stretch; }
}
.cons-btn:disabled { opacity: 0.6; cursor: not-allowed; }
.cons-notice {
    display: flex; align-items: center; gap: 8px;
    margin-bottom: 16px;
    padding: 12px 16px;
    border: 1px solid #f5d48a;
    border-radius: 12px;
    background: $amber-soft;
    color: $amber;
    font-size: 13.5px;
}
.cons-doc-info {
    strong { display: block; font-size: 13px; font-weight: 700; b { color: #dc2626; } }
    small { display: block; font-size: 11.5px; color: #4b5563; margin-top: 2px; line-height: 1.4; }
}

/* Pricing */
.cons-note { font-size: 13px; color: #374151; line-height: 1.5; margin: 0 0 14px; }
.cons-table-wrap { border: 1px solid $line; border-radius: 8px; overflow: hidden; }
.cons-table {
    width: 100%; border-collapse: collapse; font-size: 13px;
    th { background: #f7f6fb; font-size: 12px; font-weight: 700; color: #374151; text-align: left; padding: 10px 14px; }
    td { padding: 12px 14px; border-top: 1px solid $line; }
    .num { text-align: right; }
}
.cons-amount { color: $brand; font-weight: 700; }
.cons-terms {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    margin-top: 16px;
}
.cons-term {
    border: 1px solid $line;
    border-radius: 6px;
    background: #fafafc;
    padding: 10px 14px;
    small { display: block; font-size: 11px; color: #4b5563; margin-bottom: 2px; }
    strong { font-size: 13px; }
}

/* Side cards */
.cons-side-card { background: #fff; border: 1px solid $line; border-radius: 12px; overflow: hidden; }
.cons-progress-head {
    background: $brand-dark; color: #fff;
    padding: 18px 20px 16px;
    p { margin: 10px 0 0; font-size: 12px; }
}
.cons-progress-title {
    display: flex; justify-content: space-between; align-items: baseline;
    span { font-weight: 700; font-size: 15px; }
    strong { color: #d98bf0; font-size: 17px; }
}
.cons-progress-bar {
    margin-top: 10px; height: 6px; border-radius: 999px; background: rgba(255, 255, 255, .85);
    span { display: block; height: 100%; border-radius: inherit; background: #a855f7; transition: width .3s; }
}
.cons-checklist {
    list-style: none; margin: 0; padding: 0;
    li {
        display: flex; align-items: center; gap: 10px;
        padding: 11px 20px;
        border-bottom: 1px solid $line;
    }
}
.cons-check-label { flex: 1; font-size: 13px; font-weight: 600; color: #374151; }
.cons-finish {
    width: 100%; border: 0;
    background: #f6f1fb; color: $brand;
    font-weight: 700; font-size: 13px;
    padding: 14px;
    cursor: pointer;
    &:hover { background: #efe5f8; }
}

.cons-kit-head {
    width: 100%; border: 0;
    display: flex; justify-content: space-between; align-items: center;
    background: #a7279b; color: #fff;
    padding: 12px 20px;
    font-weight: 700; font-size: 14px;
    cursor: pointer;
    i { transition: transform .2s; &.closed { transform: rotate(180deg); } }
}
.cons-kit-body { padding: 16px 20px; display: flex; flex-direction: column; gap: 10px; }
.cons-kit-item {
    display: flex; align-items: center; gap: 12px;
    border: 1px solid $line; border-radius: 8px;
    padding: 10px;
    strong { display: block; font-size: 12.5px; }
    small { display: block; font-size: 11px; color: $muted; margin-top: 2px; }
}
.cons-kit-thumb {
    flex: none;
    width: 58px; height: 38px;
    border-radius: 6px;
    display: grid; place-items: center;
    background: $brand-soft; color: $brand;
    &--video { background: linear-gradient(135deg, #2a0a26, #6b0f60); color: #fff; }
}


.cons-toast {
    position: fixed; bottom: 24px; left: 50%;
    transform: translateX(-50%);
    background: $ink; color: #fff;
    font-size: 13px;
    padding: 10px 16px; border-radius: 8px;
    z-index: 1000;
}

/* Responsive */
@media (max-width: 991px) {
    .cons-col-side { position: static; }
}
@media (max-width: 640px) {
    .cons-hero { flex-direction: column; align-items: flex-start; padding: 20px; }
    .cons-hero-status { position: static !important; }
    .cons-card-body { padding: 16px; }
    .cons-row-3, .cons-row-4, .cons-row-addr, .cons-row-2, .cons-stat-grid { grid-template-columns: 1fr; }
    .cons-terms { grid-template-columns: 1fr 1fr; }
    .cons-doc-row {
        grid-template-columns: 1fr auto;
        .cons-doc-info { grid-column: 1 / -1; }
        .cons-badge { grid-column: 1; justify-self: start; }
        .cons-doc-btns { grid-column: 2; }
    }
    .cons-segment { display: flex; button { min-width: 0; flex: 1; } }
}
</style>
