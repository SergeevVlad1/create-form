
import type { FormConfig } from "../../store/types";
import { FormField } from "./FormField";
import { FormStore } from "../../store/formStore";
import { observer } from "mobx-react-lite";

interface FormBuilderProps {
  config: FormConfig
  store: FormStore
}

export const FormBuilder = observer(function FormBuilder({
  config,
  store,
}: FormBuilderProps) {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const isValid = await store.validateForm();
    
    if (!isValid) {
      return; 
    }
    
    store.isSubmitting = true;
    
    try {
      await config.onSubmit(store.values);
      
      if (config.resetOnSubmit) {
        store.reset();
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      store.isSubmitting = false;
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {config.fields.map((field) => (
        <FormField
          key={field.name}
          config={field}
          value={store.values[field.name] ?? ""}
          error={store.errors[field.name]}
          touched={store.touched[field.name]}
          onChange={(value) => store.setFieldValue(field.name, value)}
          onBlur={() => store.setFieldTouched(field.name)}
        />
      ))}

      <button type="submit" disabled={store.isSubmitting}>
      Отправить
      </button>
    </form>
  )
})
