import { SAMPLE_MESSAGES } from '../lib/siteConfig';

const GROUPS = [
  { label: 'Account Notifications', messages: SAMPLE_MESSAGES.slice(0, 3) },
  { label: 'Customer Care', messages: SAMPLE_MESSAGES.slice(3, 5) },
];

export default function SampleMessages() {
  return (
    <div>
      <h3 className="text-xl font-bold mb-4" style={{ color: '#1F2937' }}>Sample Messages</h3>
      {GROUPS.map((group) => (
        <div key={group.label} className="mb-6">
          <h4 className="text-base font-semibold mb-3" style={{ color: '#1F2937' }}>{group.label}</h4>
          <div className="space-y-3">
            {group.messages.map((message) => (
              <div
                key={message}
                className="rounded-xl px-4 py-3 text-sm"
                style={{ backgroundColor: '#F3F4F6', color: '#6B7280' }}
              >
                {message}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
