const endDateCalculation = (startDate: Date, durationDays: number) => {
  const start = new Date(startDate);
  const end = new Date(start); // clone

  end.setDate(startDate.getDate() + durationDays);
  console.log('endDate :', end, new Date(end));
  return new Date(end);
};

export { endDateCalculation };
