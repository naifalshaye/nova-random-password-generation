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
          type="text"
          class="w-full form-control form-input form-control-bordered form-input-bordered"
          :class="errorClasses"
          :placeholder="field.name"
          :disabled="isReadonly"
          autocomplete="new-password"
          spellcheck="false"
        />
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

export default {
  mixins: [FormField, HandlesValidationErrors],

  props: ['resourceName', 'resourceId', 'field'],

  data() {
    return {
      tooltip: 'Copy to clipboard',
    }
  },

  methods: {
    generate() {
      let chars = ''

      if (this.field.exclude_rules && this.field.exclude_rules.length > 0) {
        for (let j = 0; j < this.field.exclude_rules.length; j++) {
          this.field.exclude_rules[j] = this.field.exclude_rules[j].toLowerCase()
        }

        if (
          this.field.exclude_rules.includes('symbols') &&
          this.field.exclude_rules.includes('numbers') &&
          this.field.exclude_rules.includes('uppercase') &&
          this.field.exclude_rules.includes('lowercase')
        ) {
          alert('Include at least one characters type! Symbols, Numbers, Lowercase, Uppercase')

          return false
        }

        if (!this.field.exclude_rules.includes('symbols')) {
          chars += '!@#$%^&*()-+<>'
        }
        if (!this.field.exclude_rules.includes('numbers')) {
          chars += '1234567890'
        }
        if (!this.field.exclude_rules.includes('uppercase')) {
          chars += 'ABCDEFGHIJKLMNOP'
        }
        if (!this.field.exclude_rules.includes('lowercase')) {
          chars += 'abcdefghijklmnopqrstuvwxyz'
        }
      } else {
        chars = 'abcdefghijklmnopqrstuvwxyz!@#$%^&*()-+<>1234567890ABCDEFGHIJKLMNOP'
      }

      let pass = ''
      let length = 10

      if (this.field.length > 0) {
        length = this.field.length
      }

      for (let x = 0; x < length; x++) {
        const i = Math.floor(Math.random() * chars.length)
        pass += chars.charAt(i)
      }

      this.value = pass
      this.tooltip = 'Copy to clipboard'
    },

    copyPassword() {
      if (!this.value) {
        this.tooltip = 'Generate a password first'

        return
      }

      const legacyCopy = () => {
        // The Clipboard API needs a secure context (HTTPS); fall back to the legacy copy command.
        this.$refs.input.select()
        document.execCommand('copy')
      }

      const copied = navigator.clipboard
        ? navigator.clipboard.writeText(this.value).catch(legacyCopy)
        : Promise.resolve(legacyCopy())

      copied.then(() => {
        this.tooltip = 'Copied'
      })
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
