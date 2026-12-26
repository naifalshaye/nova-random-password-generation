<template>
  <DefaultField
    :field="field"
    :errors="errors"
    :show-help-text="showHelpText"
    :full-width-content="fullWidthContent"
  >
    <template #field>
      <div style="display: flex">
        <input
          :id="field.attribute"
          ref="input"
          v-model="value"
          :type="valueHidden ? 'password' : 'text'"
          class="w-full form-control form-input form-control-bordered form-input-bordered"
          :class="errorClasses"
          :placeholder="field.name"
          :disabled="isReadonly"
          autocomplete="new-password"
          spellcheck="false"
        />
        <button
          v-if="field.masked"
          type="button"
          class="showButton"
          :title="valueHidden ? 'Show password' : 'Hide password'"
          @click="revealed = !revealed"
        >
          {{ valueHidden ? 'Show' : 'Hide' }}
        </button>
        <input
          type="button"
          class="button"
          value="***"
          title="Generate password"
          :disabled="isReadonly"
          @click="generate"
        />
        <div class="tooltip">
          <button type="button" class="copyButtton" @click="copyPassword">
            <span class="tooltiptext">{{ tooltip }}</span>
            Copy
          </button>
        </div>
      </div>
    </template>
  </DefaultField>
</template>

<script>
import { FormField, HandlesValidationErrors } from 'laravel-nova'
import { generatePassword } from '../passwordGenerator'

export default {
  mixins: [FormField, HandlesValidationErrors],

  props: ['resourceName', 'resourceId', 'field'],

  data() {
    return {
      tooltip: 'Copy to clipboard',
      revealed: false,
    }
  },

  computed: {
    /**
     * A masked() field hides its value until Show is clicked.
     */
    valueHidden() {
      return Boolean(this.field.masked) && !this.revealed
    },
  },

  methods: {
    generate() {
      try {
        // A new password stays hidden on a masked() field; Show and Copy still work.
        this.value = generatePassword(this.field.length, this.field.exclude_rules)
        this.tooltip = 'Copy to clipboard'
      } catch (error) {
        Nova.error(error.message)
      }
    },

    copyPassword() {
      if (!this.value) {
        this.tooltip = 'Generate a password first'

        return
      }

      const copied = navigator.clipboard
        ? navigator.clipboard.writeText(this.value).catch(this.legacyCopy)
        : Promise.resolve(this.legacyCopy())

      copied.then(() => {
        this.tooltip = 'Copied'
      })
    },

    /**
     * The Clipboard API needs a secure context (HTTPS); fall back to the legacy copy command.
     */
    legacyCopy() {
      if (!this.valueHidden) {
        this.$refs.input.select()
        document.execCommand('copy')

        return
      }

      // Browsers don't copy from a password input, so copy a hidden value from a temporary textarea.
      const textarea = document.createElement('textarea')
      textarea.value = this.value
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      textarea.remove()
    },

    /*
     * Set the initial, internal value for the field.
     */
    setInitialValue() {
      this.value = this.field.value || ''
    },

    /**
     * Fill the given FormData object with the field's internal value.
     */
    fill(formData) {
      this.fillIfVisible(formData, this.fieldAttribute, this.value || '')
    },
  },
}
</script>
