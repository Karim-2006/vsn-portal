import { ref, reactive } from 'vue';
import { z, ZodError } from 'zod';

export function useFormValidation<T extends z.ZodType<any, any>>(schema: T) {
  const errors = reactive<Record<string, string>>({});
  const isSubmitting = ref(false);

  const validate = (data: unknown): boolean => {
    errors.email = ''; // clear specific fields or clear all
    Object.keys(errors).forEach(key => delete errors[key]);
    
    try {
      schema.parse(data);
      return true;
    } catch (error) {
      if (error instanceof ZodError) {
        error.issues.forEach((issue) => {
          const path = issue.path.join('.');
          errors[path] = issue.message;
        });
      }
      return false;
    }
  };

  const validateField = (field: string, data: unknown) => {
    try {
      // Pick specific field from schema if it's an object schema
      // This is a bit complex with generic Zod schemas, 
      // but for simple object schemas we can try to extract the shape.
      // For now, let's just parse the whole thing and check for the specific field error
      // Or better: Use schema.shape[field].safeParse(value) if possible.
      
      // Simpler approach: Parse full object, filter errors for this path
      schema.parse(data);
      delete errors[field];
    } catch (error) {
      if (error instanceof ZodError) {
        const fieldError = error.issues.find(e => e.path.join('.') === field);
        if (fieldError) {
          errors[field] = fieldError.message;
        } else {
          delete errors[field];
        }
      }
    }
  };
  
  const setErrors = (serverErrors: any[]) => {
      // Clear existing
      Object.keys(errors).forEach(key => delete errors[key]);
      
      if (Array.isArray(serverErrors)) {
          serverErrors.forEach((err: any) => {
              // Handle Zod issue format from server
              if (err.path && err.message) {
                  const path = Array.isArray(err.path) ? err.path.join('.') : err.path;
                  errors[path] = err.message;
              } 
              // Handle generic field error format if different
              else if (err.field && err.message) {
                  errors[err.field] = err.message;
              }
          });
      }
  };

  return {
    errors,
    validate,
    validateField,
    setErrors,
    isSubmitting
  };
}
