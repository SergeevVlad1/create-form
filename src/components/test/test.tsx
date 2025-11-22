import { useMemo, useCallback } from "react";
import { observer } from "mobx-react-lite";
import { FormBuilder } from "../FormBuilder/FormBuilder";
import { FormStore } from "../../store/formStore";
import type { FormConfig, FieldConfig } from "../../store/types";
import { useCreateItem } from "../../services/api";
import type { FormData } from "../../store/types";

export const Test = observer(() => {
  const useCreateItemMutation = useCreateItem();

  const fieldsConfig = useMemo<FieldConfig[]>(() => [
    {
      name: "title",
      type: "text",
      label: "Название",
      placeholder: "Введите название",
      text: "НазваниеText",
      validation: [
        {
          type: "required",
          message: "Название обязательно для заполнения",
        },
        {
          type: "minLength",
          value: 3,
          message: "Минимум 3 символа",
        },
        {
          type: "maxLength",
          value: 100,
          message: "Максимум 100 символов",
        },
      ],
    },
  ], []);

  const handleSubmit = useCallback(async (data: FormData) => {
    useCreateItemMutation.mutateAsync(data);
  }, [useCreateItemMutation]);

  const config = useMemo<FormConfig>(() => ({
    fields: fieldsConfig,
    onSubmit: handleSubmit,
  }), [fieldsConfig, handleSubmit]);

  const store = useMemo(() => new FormStore(fieldsConfig), [fieldsConfig]);
    
  return (
    <div>
      <FormBuilder config={config} store={store} />
      {store.errors.title && (
        <p style={{ color: "red", marginTop: "8px" }}>{store.errors.title}</p>
      )}
    </div>
  );
});