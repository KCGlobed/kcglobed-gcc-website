<template>
  <div class="otp-container">
    <div v-if="showPhone" class="mb-2">
      <label v-if="label" class="form-label fw-bold small">{{ label }}</label>
      <div class="otp-row">
        <input
          :value="modelValue"
          @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
          type="tel"
          inputmode="numeric"
          maxlength="10"
          class="form-control otp-field"
          :class="{ 'otp-field--verified': verified, 'is-invalid': error || sendError }"
          :placeholder="placeholder"
          :readonly="verified"
        >
        <span v-if="verified" class="otp-btn otp-btn--verified">
          <i class="ti ti-circle-check"></i> Verified
        </span>
        <button
          v-else
          type="button"
          class="otp-btn otp-btn--outline"
          :disabled="isSending || timer > 0"
          @click="handleSend"
        >
          <span v-if="isSending" class="spinner-border spinner-border-sm"></span>
          <template v-else-if="otpSent && timer > 0">Resend {{ timer }}s</template>
          <template v-else-if="otpSent">Resend</template>
          <template v-else>Send OTP</template>
        </button>
      </div>
      <small class="text-danger d-block mt-1" v-if="error || sendError">{{ error || sendError }}</small>
    </div>

    <!-- OTP Input Field -->
    <div v-if="showOtp && otpSent && !verified" class="mb-2 animate-fade-in">
      <label class="form-label fw-bold small">Enter OTP*</label>
      <div class="otp-row">
        <input
          :value="userOtp"
          @input="onOtpInput"
          type="text"
          inputmode="numeric"
          autocomplete="one-time-code"
          maxlength="6"
          class="form-control otp-field otp-field--code"
          :class="{ 'is-invalid': otpError }"
          placeholder="Enter 6-digit OTP"
          @keydown.enter.prevent="handleVerify"
        >
        <button
          type="button"
          class="otp-btn otp-btn--solid"
          :disabled="isVerifying || userOtp.length !== 6"
          @click="handleVerify"
        >
          <span v-if="isVerifying" class="spinner-border spinner-border-sm"></span>
          <template v-else>Confirm</template>
        </button>
      </div>
      <small class="text-danger d-block mt-1" v-if="otpError">{{ otpError }}</small>
      <small v-else class="otp-hint d-block mt-1">OTP sent to +91 {{ maskedPhone }}. Valid for 10 minutes.</small>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue';

const props = defineProps({
  modelValue: { type: String, required: true },
  label: { type: String, default: 'Phone Number*' },
  placeholder: { type: String, default: 'Mobile number' },
  error: { type: String, default: '' },
  verified: { type: Boolean, default: false },
  showPhone: { type: Boolean, default: true },
  showOtp: { type: Boolean, default: true },
  sent: { type: Boolean, default: false }
});

const emit = defineEmits(['update:modelValue', 'update:verified', 'update:sent', 'otp-sent', 'error-clear']);

const otpSent = ref(props.sent);
const isSending = ref(false);
const isVerifying = ref(false);
const userOtp = ref('');
const otpError = ref('');
const sendError = ref('');
const timer = ref(0);
let timerInterval: any = null;

const startTimer = () => {
  timer.value = 60;
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (timer.value > 0) timer.value--;
    else clearInterval(timerInterval);
  }, 1000);
};

const isValidMobile = (phone: string) => /^[6-9]\d{9}$/.test(phone);

const maskedPhone = computed(() => {
  const p = props.modelValue || '';
  return p.length === 10 ? `${p.slice(0, 2)}******${p.slice(-2)}` : p;
});

const onOtpInput = (e: Event) => {
  const el = e.target as HTMLInputElement;
  userOtp.value = el.value.replace(/\D/g, '').slice(0, 6);
  el.value = userOtp.value;
  otpError.value = '';
};

const handleSend = async () => {
  if (!props.modelValue || !isValidMobile(props.modelValue)) {
    emit('update:verified', false);
    sendError.value = 'Please enter a valid 10-digit mobile number';
    return;
  }
  
  isSending.value = true;
  otpError.value = '';
  sendError.value = '';
  emit('error-clear');
  try {
    const res: any = await $fetch('/api/otp/send', {
      method: 'POST',
      body: { mobile: props.modelValue }
    });
    if (res.success) {
      otpSent.value = true;
      emit('update:sent', true);
      startTimer();
      emit('otp-sent');
    }
  } catch (err: any) {
    sendError.value = err.data?.statusMessage || 'Failed to send OTP';
  } finally {
    isSending.value = false;
  }
};

const handleVerify = async () => {
  if (!userOtp.value || userOtp.value.length !== 6) {
    otpError.value = 'Please enter a 6-digit OTP';
    return;
  }
  isVerifying.value = true;
  otpError.value = '';
  try {
    const res: any = await $fetch('/api/otp/verify', {
      method: 'POST',
      body: { mobile: props.modelValue, otp: userOtp.value }
    });
    if (res.success) {
      emit('update:verified', true);
      emit('error-clear');
      otpError.value = '';
    }
  } catch (err: any) {
    otpError.value = err.data?.statusMessage || 'Invalid or expired OTP';
  } finally {
    isVerifying.value = false;
  }
};

watch(() => props.sent, (newVal) => {
  otpSent.value = newVal;
  if (!newVal) { userOtp.value = ''; otpError.value = ''; sendError.value = ''; }
});

watch(() => props.modelValue, () => { sendError.value = ''; });

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval);
});
</script>

<style scoped>
.otp-row {
  display: flex;
  gap: 6px;
  align-items: stretch;
}

.otp-field {
  flex: 1 1 auto;
  min-width: 0;
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 12px;
  padding: 10px 16px;
  font-size: 14px;
  transition: all 0.3s ease;
}

@media (min-width: 768px) {
  .otp-field {
    padding: 12px 14px;
  }
}

.otp-field:focus {
  background-color: #fff;
  border-color: #8A2BE2;
  box-shadow: 0 0 0 4px rgba(138, 43, 226, 0.1);
  outline: none;
}

.otp-field.is-invalid {
  border-color: #dc3545;
}

.otp-field--verified,
.otp-field--verified:focus {
  border-color: #28a745;
  background-color: #f0fff4;
  color: #155724;
  font-weight: 600;
  box-shadow: none;
}

.otp-field--code {
  letter-spacing: 6px;
  font-weight: 600;
}

.otp-field--code::placeholder {
  letter-spacing: normal;
  font-weight: 400;
}

.otp-btn {
  flex: 0 0 auto;
  min-width: 92px;
  padding: 0 10px;
  border-radius: 12px;
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: all 0.2s ease;
}

.otp-btn--outline {
  background: #fff;
  border: 1.5px solid #8e24aa;
  color: #6a1b9a;
}

.otp-btn--outline:hover:not(:disabled) {
  background: linear-gradient(135deg, #6a1b9a 0%, #8e24aa 100%);
  border-color: transparent;
  color: #fff;
}

.otp-btn--solid {
  background: linear-gradient(135deg, #6a1b9a 0%, #8e24aa 100%);
  border: 1.5px solid transparent;
  color: #fff;
}

.otp-btn--solid:hover:not(:disabled) {
  box-shadow: 0 4px 12px rgba(106, 27, 154, 0.3);
}

.otp-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.otp-btn--verified {
  background: #f0fff4;
  border: 1.5px solid #28a745;
  color: #1e7e34;
}

.otp-hint {
  color: #6c757d;
  font-size: 12px;
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
