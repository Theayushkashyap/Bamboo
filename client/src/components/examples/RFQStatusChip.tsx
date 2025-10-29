import RFQStatusChip from '../RFQStatusChip';

export default function RFQStatusChipExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <RFQStatusChip status="OPEN" />
      <RFQStatusChip status="QUOTED" />
      <RFQStatusChip status="ACCEPTED" />
      <RFQStatusChip status="REJECTED" />
      <RFQStatusChip status="EXPIRED" />
    </div>
  );
}
