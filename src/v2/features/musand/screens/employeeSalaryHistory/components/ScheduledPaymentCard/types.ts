export type ScheduledPaymentCardProps = {
  item: any;
  getFormattedScheduledStatus: (status: any) => { key: string; color: string } | undefined;
  navigation: any;
};
