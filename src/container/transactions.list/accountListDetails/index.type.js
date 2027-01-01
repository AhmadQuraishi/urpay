//@flow

export type ContextType = {
  activeStep: number,
  setActiveStep: (num: number) => void,
};

export type SliderRefProps = {
  open: () => void,
  close: (value?: boolean) => void,
} | null;
