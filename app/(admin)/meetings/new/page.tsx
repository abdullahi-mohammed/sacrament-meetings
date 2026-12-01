import type { Metadata } from 'next';
import MeetingForm from '@/components/MeetingForm';

export const metadata: Metadata = {
  title: 'Create Meeting',
  description:
    'Create a new sacrament meeting agenda for the Oak Hills 2nd Ward bishopric planners.',
};

export default function NewMeetingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <MeetingForm mode="create" />
    </div>
  );
}
