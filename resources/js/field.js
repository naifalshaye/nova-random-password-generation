import IndexField from './components/IndexField'
import DetailField from './components/DetailField'
import FormField from './components/FormField'

Nova.booting((app, store) => {
  app.component('index-generate-password', IndexField)
  app.component('detail-generate-password', DetailField)
  app.component('form-generate-password', FormField)
})
