'use client';

import React from 'react';
import { useController, Control } from 'react-hook-form';
import { TextField, TextFieldProps } from '@mui/material';
import { cn } from '@utils/utils';

export interface TextareaProps
  extends Omit<TextFieldProps, 'name' | 'value' | 'onChange' | 'onBlur' | 'multiline' | 'rows'> {
  control: Control<any>; // Adjust 'any' to your form values type
  name: string;
  rows?: number;
  minRows?: number;
  maxRows?: number;
}

export const Textarea: React.FC<TextareaProps> = ({
  className,
  name,
  control,
  rows = 4,
  minRows,
  maxRows,
  ...props
}) => {
  const {
    field,
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  return (
    <>
      <TextField
        multiline
        rows={rows}
        minRows={minRows}
        maxRows={maxRows}
        className={cn(className, error ? 'input_error' : '')}
        {...props}
        {...field}
      />
      {error && <span className="error_message">{error.message}</span>}
    </>
  );
};