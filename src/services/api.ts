
// Пример отправки на тестовый сервер 

import { useMutation } from "@tanstack/react-query";
import type { FormData } from "../store/types";

export function useCreateItem() {
  return useMutation({
    mutationFn: async (item: FormData) => {
      try {
        const response = await fetch("https://684fed86e7c42cfd17969bbb.mockapi.io/eco", {
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify(item),
        });
        if (response.ok) {
          return response.json();
        } else {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
      } catch (e) {
        console.error("Error creating item:", e);
        throw e;
      }
    }
    }
  )    
}