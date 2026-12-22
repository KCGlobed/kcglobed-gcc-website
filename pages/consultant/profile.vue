<template>
    <div class="cons-page">
        <!-- Same header as the student profile (/myaccount) -->
        <LayoutProfileHeader />

        <main class="container-lg cons-main">
            <div v-if="loading" class="cons-loading">Loading your profile…</div>

            <template v-else>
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
                                <button type="button" class="cons-square-btn" aria-label="Edit" @click="toggleEdit('person')"><i class="ti ti-pencil"></i></button>
                                <button type="button" class="cons-chevron" :class="{ closed: !open.person }" aria-label="Toggle section" @click="open.person = !open.person"><i class="ti ti-chevron-up"></i></button>
                            </header>
                            <div v-show="open.person" class="cons-card-body">
                                <fieldset :disabled="!editing.person" class="cons-fields">
                                    <div class="cons-row cons-row-3">
                                        <label class="cons-field"><span>First Name <b>*</b></span><input v-model.trim="person.firstName" type="text" /></label>
                                        <label class="cons-field"><span>Last Name <b>*</b></span><input v-model.trim="person.lastName" type="text" /></label>
                                        <label class="cons-field"><span>Mobile Number with Country Code <b>*</b></span>
                                            <div class="cons-phone"><input v-model.trim="person.countryCode" type="text" class="cons-cc" /><input v-model.trim="person.mobile" type="tel" /></div>
                                        </label>
                                    </div>
                                    <div class="cons-row cons-row-3">
                                        <label class="cons-field"><span>Email ID <b>*</b></span><input v-model.trim="person.email" type="email" /></label>
                                        <label class="cons-field"><span>Alternate Email ID <b>*</b></span><input v-model.trim="person.altEmail" type="email" /></label>
                                    </div>
                                    <div class="cons-row cons-row-addr">
                                        <label class="cons-field"><span>Address <b>*</b></span><input v-model.trim="person.address" type="text" /></label>
                                        <label class="cons-field"><span>Landmark <b>*</b></span><input v-model.trim="person.landmark" type="text" /></label>
                                    </div>
                                    <div class="cons-row cons-row-4">
                                        <label class="cons-field"><span>City <b>*</b></span><input v-model.trim="person.city" type="text" /></label>
                                        <label class="cons-field"><span>State <b>*</b></span><input v-model.trim="person.state" type="text" /></label>
                                        <label class="cons-field"><span>PIN Code <b>*</b></span><input v-model.trim="person.pincode" type="text" inputmode="numeric" /></label>
                                        <label class="cons-field"><span>Country <b>*</b></span><input v-model.trim="person.country" type="text" /></label>
                                    </div>
                                </fieldset>
                                <div v-if="editing.person" class="cons-actions">
                                    <button type="button" class="cons-btn cons-btn--ghost" @click="toggleEdit('person')">Cancel</button>
                                    <button type="button" class="cons-btn cons-btn--primary" @click="saveSection('person')">Save</button>
                                </div>
                            </div>
                        </section>

                        <!-- Organization Details -->
                        <section id="cons-org" class="cons-card">
                            <header class="cons-card-head">
                                <span class="cons-step" :class="{ done: orgDone }"><i class="ti ti-check"></i></span>
                                <h2>Organization Details</h2>
                                <span class="cons-badge cons-badge--grey">Optional</span>
                                <button type="button" class="cons-square-btn" aria-label="Edit" @click="toggleEdit('org')"><i class="ti ti-pencil"></i></button>
                                <button type="button" class="cons-chevron" :class="{ closed: !open.org }" aria-label="Toggle section" @click="open.org = !open.org"><i class="ti ti-chevron-up"></i></button>
                            </header>
                            <div v-show="open.org" class="cons-card-body">
                                <!-- Type tabs stay clickable outside edit mode: they switch the documents list below -->
                                <span class="cons-label">Type of Organization</span>
                                <div class="cons-segment" role="tablist">
                                    <button v-for="t in orgTypes" :key="t" type="button" role="tab" :aria-selected="org.type === t" :class="{ active: org.type === t }" @click="org.type = t">{{ t }}</button>
                                </div>
                                <fieldset :disabled="!editing.org" class="cons-fields">
                                    <div class="cons-row cons-row-3">
                                        <label class="cons-field"><span>Legal Name of Organization</span><input v-model.trim="org.legalName" type="text" /></label>
                                        <label class="cons-field"><span>Trade Name/Brand Name</span><input v-model.trim="org.tradeName" type="text" /></label>
                                        <label class="cons-field"><span>Official Email ID</span><input v-model.trim="org.email" type="email" /></label>
                                    </div>
                                    <div class="cons-row cons-row-3">
                                        <label class="cons-field"><span>Website Link</span><input v-model.trim="org.website" type="text" /></label>
                                        <label class="cons-field"><span>Office Number with Country Code</span>
                                            <div class="cons-phone"><input v-model.trim="org.countryCode" type="text" class="cons-cc" /><input v-model.trim="org.phone" type="tel" /></div>
                                        </label>
                                    </div>
                                </fieldset>

                                <hr class="cons-divider" />
                                <h3 class="cons-subhead">Statutory details and documents</h3>
                                <!-- Which documents show depends on the Type of Organization (see statutoryByType) -->
                                <div class="cons-row cons-row-2">
                                    <div v-for="s in statutory" :key="s.key" class="cons-field">
                                        <span>{{ s.label }}</span>

                                        <!-- Not applicable for this organization type -->
                                        <div v-if="s.kind === 'na'" class="cons-na-box">NA for {{ org.type }}</div>

                                        <!-- Document only, no number -->
                                        <div v-else-if="s.kind === 'file'" class="cons-file-box">
                                            <span class="cons-logo-name">{{ files[s.key]?.name || 'No file uploaded' }}</span>
                                            <button type="button" class="cons-btn cons-btn--sm" @click="pickFile(s.key)">{{ files[s.key] ? 'View' : 'Upload' }}</button>
                                        </div>

                                        <!-- Number + document -->
                                        <template v-else>
                                            <input v-model.trim="org[s.key]" type="text" :readonly="!editing.org" />
                                            <div class="cons-file-line">
                                                <span v-if="files[s.key]" class="cons-file-ok"><i class="ti ti-check"></i>{{ files[s.key]?.name }}</span>
                                                <span v-else class="cons-file-missing"><i class="ti ti-alert-circle"></i>No file uploaded</span>
                                                <button type="button" class="cons-btn cons-btn--sm" @click="pickFile(s.key)">{{ files[s.key] ? 'View' : 'Upload' }}</button>
                                            </div>
                                        </template>
                                    </div>
                                </div>
                                <div class="cons-row cons-row-2">
                                    <div class="cons-field">
                                        <span>Upload Logo</span>
                                        <div class="cons-logo-box">
                                            <span class="cons-logo-mark">{{ logoInitials }}</span>
                                            <span class="cons-logo-name">{{ files.logo?.name || 'No logo uploaded' }}</span>
                                            <button type="button" class="cons-btn cons-btn--sm" @click="pickFile('logo')">{{ files.logo ? 'View' : 'Upload' }}</button>
                                        </div>
                                    </div>
                                </div>

                                <fieldset :disabled="!editing.org" class="cons-fields">
                                    <hr class="cons-divider" />
                                    <h3 class="cons-subhead">Registered Address</h3>
                                    <div class="cons-row cons-row-addr">
                                        <label class="cons-field"><span>Registered Address</span><input v-model.trim="org.address" type="text" /></label>
                                        <label class="cons-field"><span>Landmark</span><input v-model.trim="org.landmark" type="text" /></label>
                                    </div>
                                    <div class="cons-row cons-row-4">
                                        <label class="cons-field"><span>City</span><input v-model.trim="org.city" type="text" /></label>
                                        <label class="cons-field"><span>State</span><input v-model.trim="org.state" type="text" /></label>
                                        <label class="cons-field"><span>PIN Code</span><input v-model.trim="org.pincode" type="text" inputmode="numeric" /></label>
                                        <label class="cons-field"><span>Country</span><input v-model.trim="org.country" type="text" /></label>
                                    </div>
                                </fieldset>
                                <div v-if="editing.org" class="cons-actions">
                                    <button type="button" class="cons-btn cons-btn--ghost" @click="toggleEdit('org')">Cancel</button>
                                    <button type="button" class="cons-btn cons-btn--primary" @click="saveSection('org')">Save</button>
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
                                        <small>{{ files[d.key]?.name || d.hint }}</small>
                                    </div>
                                    <select v-if="d.options" v-model="docTypes[d.key]" class="cons-select">
                                        <option value="">Select document</option>
                                        <option v-for="o in d.options" :key="o" :value="o">{{ o }}</option>
                                    </select>
                                    <span class="cons-badge" :class="files[d.key] ? 'cons-badge--green' : 'cons-badge--amber'">{{ files[d.key] ? 'Uploaded' : 'Pending' }}</span>
                                    <button type="button" class="cons-btn" :class="files[d.key] ? 'cons-btn--outline' : 'cons-btn--primary'" @click="pickFile(d.key)">
                                        {{ files[d.key] ? 'View' : 'Upload' }}
                                    </button>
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
import { ref, reactive, computed, onMounted } from 'vue'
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

const loading = ref(true)
const toast = ref('')

type Section = 'person' | 'org'
const open = reactive({ person: true, org: true, docs: true, kit: true })
const editing = reactive<Record<Section, boolean>>({ person: false, org: false })

const person = reactive({
    firstName: '', lastName: '', countryCode: '+91', mobile: '',
    email: '', altEmail: '', address: '', landmark: '',
    city: '', state: '', pincode: '', country: '', image: null as string | null,
})

const orgTypes = ['Company', 'Partnership', 'Sole Proprietor']
const org = reactive<Record<string, string>>({
    type: 'Company', legalName: '', tradeName: '', email: '', website: '',
    countryCode: '+91', phone: '', gst: '', pan: '', tan: '', cin: '',
    address: '', landmark: '', city: '', state: '', pincode: '', country: '',
})

// Statutory documents per Type of Organization, as in the design.
// kind: 'number' = number + upload, 'file' = upload only, 'na' = not applicable.
type StatutoryItem = { key: string; label: string; kind: 'number' | 'file' | 'na' }
const GST: StatutoryItem = { key: 'gst', label: 'GST/ Sales Tax Number and upload certificate', kind: 'number' }
const TAN: StatutoryItem = { key: 'tan', label: 'TAN Number & Upload', kind: 'number' }
const statutoryByType: Record<string, StatutoryItem[]> = {
    'Company': [
        GST,
        { key: 'pan', label: 'PAN Number & upload', kind: 'number' },
        TAN,
        { key: 'cin', label: 'CIN Number and Upload Certificate of Incorporation', kind: 'number' },
    ],
    'Partnership': [
        { ...GST, label: 'GST/ Sales Tax Number and upload' },
        { key: 'pan', label: 'PAN Number & upload', kind: 'number' },
        TAN,
        { key: 'deed', label: 'Partnership Registration', kind: 'file' },
    ],
    'Sole Proprietor': [
        GST,
        { key: 'pan', label: 'PAN Number & upload', kind: 'na' },
        TAN,
        { key: 'cin', label: 'CIN Number / Partnership Deed', kind: 'na' },
    ],
}
const statutory = computed(() => statutoryByType[org.type] ?? statutoryByType['Company'])

const idProofs = ['Driving License', 'Passport', 'Aadhar Card', 'Voter Card', 'National ID Card']
const documents = [
    { key: 'profileDoc', label: 'Profile Upload', hint: 'PDF or Word.' },
    { key: 'photo', label: 'Passport Size Photo Upload', hint: 'JPG or PNG.' },
    { key: 'idProof', label: 'Identity Proof Upload', hint: 'Driving License, Passport, Aadhar Card, Voter Card or National ID Card', options: idProofs },
    { key: 'addressProof', label: 'Address Proof Upload', hint: 'Driving License, Passport, Aadhar Card, Voter Card, National ID Card, Utility Bill or Rent Agreement', options: [...idProofs, 'Utility Bill', 'Rent Agreement'] },
    { key: 'taxId', label: 'Tax Identification Upload', hint: 'PAN Card, SSN Card or Other Tax Identification Card', options: ['PAN Card', 'SSN Card', 'Other Tax Identification Card'] },
]
const docTypes = reactive<Record<string, string>>({ idProof: '', addressProof: '', taxId: '' })

// Files chosen in this session. Not sent anywhere yet: see saveSection().
const files = reactive<Record<string, File | null>>({})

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
const partnerId = computed(() => `GCC-AC-${new Date().getFullYear()}-${String(userId.value ?? 0).padStart(5, '0')}`)
const logoInitials = computed(() => {
    const name = org.tradeName || org.legalName || fullName.value
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]?.toUpperCase()).join('') || 'GC'
})

const personRequired = ['firstName', 'lastName', 'mobile', 'email', 'altEmail', 'address', 'landmark', 'city', 'state', 'pincode', 'country'] as const
const personDone = computed(() => personRequired.every(k => !!person[k]))
const orgDone = computed(() => !!org.legalName)
const docsUploaded = computed(() => documents.filter(d => files[d.key]).length)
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

// --- Actions ---
let snapshot: Record<string, unknown> | null = null
function toggleEdit(section: Section) {
    const target = section === 'person' ? person : org
    if (editing[section]) {
        if (snapshot) Object.assign(target, snapshot)
        snapshot = null
        editing[section] = false
    } else {
        snapshot = { ...target }
        editing[section] = true
        open[section] = true
    }
}

function saveSection(section: Section) {
    // TODO: send to the consultant profile API once the backend endpoint exists.
    snapshot = null
    editing[section] = false
    showToast('Saved on this page. Server save is not connected yet.')
}

const fileInput = ref<HTMLInputElement | null>(null)
let pendingKey = ''
function pickFile(key: string) {
    const existing = files[key]
    if (existing) {
        window.open(URL.createObjectURL(existing), '_blank')
        return
    }
    pendingKey = key
    fileInput.value?.click()
}
function onFileChosen(e: Event) {
    const input = e.target as HTMLInputElement
    const file = input.files?.[0]
    if (file && pendingKey) files[pendingKey] = file
    input.value = ''
    pendingKey = ''
}

function goToFirstPending() {
    const next = checklist.value.find(c => !c.done)
    document.getElementById(next?.target ?? 'cons-person')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function showToast(msg: string) {
    toast.value = msg
    setTimeout(() => { toast.value = '' }, 3000)
}

async function loadProfile() {
    const token = getAccessToken()
    if (!token || userId.value == null) return
    try {
        // Consultant accounts are returned by view-admin-detail
        // ({ id, first_name, last_name, email, phone1, role }); view-student-detail is empty for them.
        const res: any = await $fetch(`${config.public.apiBase}/api/users/view-admin-detail/${userId.value}`, {
            headers: { Authorization: `Bearer ${token}` },
        })
        const d = res?.data ?? {}
        Object.assign(person, {
            firstName: d.first_name || '',
            lastName: d.last_name || '',
            email: d.email || '',
            mobile: d.phone1 || '',
            address: d.address || '',
            city: d.city || '',
            state: d.state || '',
            country: d.country || '',
            pincode: d.pincode || '',
            image: d.image || null,
        })
    } catch (err) {
        console.error('[ConsultantProfile] Failed to load profile:', err)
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

.cons-field input, .cons-select {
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

.cons-file-line {
    display: flex; align-items: center; justify-content: space-between;
    font-size: 12px;
}
.cons-file-ok { color: #374151; i { color: #16a34a; margin-right: 6px; } }
.cons-file-missing { color: #b45309; i { margin-right: 6px; } }

.cons-na-box, .cons-file-box {
    display: flex; align-items: center;
    min-height: 82px;
    padding: 10px 12px;
    border: 1px dashed #d4d4dc;
    border-radius: 8px;
    background: #fafafc;
}
.cons-na-box { justify-content: center; font-size: 12.5px; color: #4b5563; }
.cons-file-box { gap: 12px; }
.cons-field input[readonly] { cursor: default; }
.cons-logo-box {
    display: flex; align-items: center; gap: 12px;
    padding: 10px;
    border: 1px dashed #d4d4dc;
    border-radius: 8px;
}
.cons-logo-mark {
    width: 52px; height: 52px;
    border-radius: 8px;
    background: #4c1373; color: #fff;
    display: grid; place-items: center;
    font-weight: 700; font-size: 18px;
}
.cons-logo-name { flex: 1; font-size: 12px; color: #374151; }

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
    &--sm { height: 36px; padding: 0 14px; }
    &--primary { background: $brand; border-color: $brand; color: #fff; &:hover { background: #730c68; } }
    &--outline { background: #fff; }
    &--ghost { border-color: transparent; }
}
.cons-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px; }

/* Documents */
.cons-docs { padding-top: 6px; padding-bottom: 6px; }
.cons-doc-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 146px auto 72px;
    align-items: center;
    gap: 12px;
    padding: 14px 0;
    border-bottom: 1px solid $line;
    &:last-child { border-bottom: 0; }
    .cons-select { grid-column: 2; }
    .cons-badge { grid-column: 3; justify-self: end; }
    .cons-btn { grid-column: 4; }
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
    .cons-row-3, .cons-row-4, .cons-row-addr, .cons-row-2 { grid-template-columns: 1fr; }
    .cons-terms { grid-template-columns: 1fr 1fr; }
    .cons-doc-row {
        grid-template-columns: 1fr auto;
        .cons-doc-info { grid-column: 1 / -1; }
        .cons-select { grid-column: 1 / -1; }
        .cons-badge { grid-column: 1; justify-self: start; }
        .cons-btn { grid-column: 2; }
    }
    .cons-segment { display: flex; button { min-width: 0; flex: 1; } }
}
</style>
