import moment from "moment";

  export const progressBarHandle = (
    start: moment.MomentInput,
    end: moment.MomentInput
  ) => {
    const startDate = moment(start);
    const endDate = moment(end).add(1, 'd');
    endDate.diff(moment(), 'days');
    endDate.diff(startDate, 'days');
    return (
      //@ts-ignore
      Math.round(((moment() - startDate) / (endDate - startDate)) * 100) + '%'
    );
  };