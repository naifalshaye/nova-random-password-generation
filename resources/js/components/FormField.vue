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
import { generatePassword } from '../passwordGenerator'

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
      try {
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
