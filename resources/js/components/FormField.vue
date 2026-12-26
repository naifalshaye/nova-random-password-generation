<template>
    <default-field :field="field">
        <template slot="field">
            <div style="display: flex">
                <input :id="field.name" type="text"
                       class="w-full form-control form-input form-input-bordered"
                       :class="errorClasses"
                       :placeholder="field.name"
                       autocomplete="off"
                       v-model="value"/>
                <input type="button" class="button"  value="***" v-on:click="generate();">
                <div class="tooltip">
                    <button type="button" class="copyButtton" v-on:click="copyPassword()">
                        <span class="tooltiptext" id="myTooltip">Copy to clipboard</span>
                        Copy
                    </button>
                </div>
            </div>
            <p v-if="hasError" class="my-2 text-danger">
                {{ firstError }}
            </p>
        </template>
    </default-field>
</template>

<script>
import { FormField, HandlesValidationErrors } from 'laravel-nova'

export default {
    mixins: [FormField, HandlesValidationErrors],

    props: ['resourceName', 'resourceId', 'field'],
    methods: {
        generate() {
          var chars = '';
            if (this.field.exclude_rules && this.field.exclude_rules.length > 0){
              for (var j = 0; j < this.field.exclude_rules.length; j++){
                this.field.exclude_rules[j] =  this.field.exclude_rules[j].toLowerCase();
              }
              if (this.field.exclude_rules.includes('symbols')
                && this.field.exclude_rules.includes('numbers')
                && this.field.exclude_rules.includes('uppercase')
                && this.field.exclude_rules.includes('lowercase')){
                alert('Include at least one characters type! Symbols, Numbers, Lowercase, Uppercase');
                return false;
              }

              if (!this.field.exclude_rules.includes('symbols')){
                chars += '!@#$%^&*()-+<>'
              }
              if (!this.field.exclude_rules.includes('numbers')){
                chars += '1234567890'
              }
              if (!this.field.exclude_rules.includes('uppercase')){
                chars += 'ABCDEFGHIJKLMNOP'
              }
              if (!this.field.exclude_rules.includes('lowercase')){
                chars += 'abcdefghijklmnopqrstuvwxyz'
              }
            } else{
              chars = 'abcdefghijklmnopqrstuvwxyz!@#$%^&*()-+<>1234567890ABCDEFGHIJKLMNOP';
            }

            var pass = "";
            var length = 10;
            if (this.field.length > 0){
                length = this.field.length;
            }
            for (var x = 0; x < length; x++) {
                var i = this.randomIndex(chars.length);
                pass += chars.charAt(i);
            }
            this.value = pass;
        },
        randomIndex(max) {
            // Random index in [0, max) from crypto.getRandomValues. A draw at or above the largest
            // multiple of max up to 2^32 is repeated, so every index is equally likely.
            var limit = Math.floor(4294967296 / max) * max;
            var buffer = new Uint32Array(1);
            do {
                window.crypto.getRandomValues(buffer);
            } while (buffer[0] >= limit);
            return buffer[0] % max;
        },
        copyPassword() {
            var copyText = document.getElementById(this.field.name);
            var tooltip = document.getElementById("myTooltip");
            if (copyText.value.length > 0) {
                copyText.select();
                document.execCommand("copy");
                tooltip.innerHTML = "Copied";
            }
            else{
                tooltip.innerHTML = "Generate a password first";
            }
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
          formData.append(this.field.attribute, this.value || '')
        },

        /**
         * Update the field's internal value.
         */
        handleChange(value) {
          this.value = value
        }
    }
}
</script>
