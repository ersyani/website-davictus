import { ArrowLeft } from 'lucide-react';

interface Announcement {
  id: number;
  date: string;
  title: string;
  category: string;
}

interface NewsAndAnnouncementsPageProps {
  onBack: () => void;
  onAnnouncementClick: (announcement: Announcement) => void;
}

export function NewsAndAnnouncementsPage({
  onBack,
  onAnnouncementClick,
}: NewsAndAnnouncementsPageProps) {
  const announcements: Announcement[] = [
    {
      id: 1,
      date: '31 December 2025',
      title: 'Restoration of Listing and Trading',
      category: 'Announcements',
    },
    {
      id: 2,
      date: '25 December 2025',
      title: 'Unaudited Interim Financial Statement Ended 30 June 2025',
      category: 'Announcements',
    },
    {
      id: 3,
      date: '23 December 2025',
      title: 'Annual Report Year Ended 31 December 2024',
      category: 'Announcements',
    },
    {
      id: 4,
      date: '30 April 2025',
      title: 'Delay in publication of accounts and temporary suspension of trading',
      category: 'Announcements',
    },
    {
      id: 5,
      date: '16 August 2024',
      title: 'Result of AGM',
      category: 'Announcements',
    },
    {
      id: 6,
      date: '25 September 2024',
      title: 'UNAUDITED INTERIM FINANCIAL STATEMENTS ENDED 30 JUNE 2024',
      category: 'Announcements',
    },
    {
      id: 7,
      date: '09 July 2024',
      title: 'Notice of AGM 2024',
      category: 'Announcements',
    },
    {
      id: 8,
      date: '30 April 2024',
      title: 'AUDITED ANNUAL RESULTS TO 31 DECEMBER 2023',
      category: 'Announcements',
    },
    {
      id: 9,
      date: '07 February 2024',
      title: 'APPOINTMENT OF NEW AUDITOR',
      category: 'Announcements',
    },
    {
      id: 10,
      date: '04 September 2023',
      title: 'UNAUDITED INTERIM FINANCIAL STATEMENTS ENDED 30 JUNE 2023',
      category: 'Announcements',
    },
    {
      id: 11,
      date: '09 August 2023',
      title: 'Result of AGM 2023',
      category: 'Announcements',
    },
    {
      id: 12,
      date: '16 August 2021',
      title: 'Notice of AGM 2021',
      category: 'Announcements',
    },
    {
      id: 13,
      date: '29 July 2021',
      title: 'Audited Annual Results to 31 December 2020',
      category: 'Announcements',
    },
    {
      id: 14,
      date: '29 June 2021',
      title: 'Temporary Suspension Of Trading',
      category: 'Announcements',
    },
    {
      id: 15,
      date: '21 June 2021',
      title: 'Equity Fundraise',
      category: 'Announcements',
    },
    {
      id: 16,
      date: '26 March 2020',
      title: 'Appointment of Franchisee',
      category: 'Announcements',
    },
    {
      id: 17,
      date: '10 March 2020',
      title: 'Re-Admission To Listing On The Official List & Trading On The London Stock Exchange',
      category: 'Announcements',
    },
    {
      id: 18,
      date: '21 February 2020',
      title: 'Prospectus - Admission & Trading on London Stock Exchange',
      category: 'Announcements',
    },
    {
      id: 19,
      date: '04 September 2019',
      title: 'Half year report ended 30 June 2019',
      category: 'Announcements',
    },
    {
      id: 20,
      date: '01 August 2019',
      title: 'Result of AGM 2019',
      category: 'Announcements',
    },
    {
      id: 21,
      date: '10 July 2019',
      title: 'Notice of AGM and Proxy form',
      category: 'Announcements',
    },
    {
      id: 22,
      date: '29 April 2019',
      title: 'Annual Report 2018',
      category: 'Announcements',
    },
    {
      id: 23,
      date: '25 March 2019',
      title: 'New Directorship Notification Under Listing Rule 9.6.14',
      category: 'Announcements',
    },
    {
      id: 24,
      date: '20 February 2019',
      title: 'Suspension of Ordinary Shares',
      category: 'Announcements',
    },
    {
      id: 25,
      date: '17 December 2018',
      title: 'Change of Registered address',
      category: 'Announcements',
    },
    {
      id: 26,
      date: '22 November 2018',
      title: 'Result of AGM 2018',
      category: 'Announcements',
    },
    {
      id: 27,
      date: '22 October 2018',
      title: '2018 AGM Notice',
      category: 'Announcements',
    },
    {
      id: 28,
      date: '24 August 2018',
      title: 'Half Year Interim Report 2018',
      category: 'Announcements',
    },
    {
      id: 29,
      date: '24 April 2018',
      title: 'Final result for year ended 31 December 2017',
      category: 'Announcements',
    },
    {
      id: 30,
      date: '24 April 2018',
      title: 'Annual Report 2017',
      category: 'Announcements',
    },
    {
      id: 31,
      date: '29 March 2018',
      title: 'Change of registered address',
      category: 'Announcements',
    },
    {
      id: 32,
      date: '05 September 2017',
      title: 'Half Year Interim Report 2017',
      category: 'Announcements',
    },
    {
      id: 33,
      date: '13 July 2017',
      title: 'Result of AGM 2017',
      category: 'Announcements',
    },
    {
      id: 34,
      date: '14 June 2017',
      title: 'Notice of AGM and Proxy form',
      category: 'Announcements',
    },
    {
      id: 35,
      date: '07 June 2017',
      title: 'Postponement of AGM announcement',
      category: 'Announcements',
    },
    {
      id: 36,
      date: '11 May 2017',
      title: 'Davictus PLC - 2017 AGM Notice',
      category: 'Announcements',
    },
    {
      id: 37,
      date: '27 April 2017',
      title: 'Annual Report 2016',
      category: 'Announcements',
    },
    {
      id: 38,
      date: '27 April 2017',
      title: 'Final result for year ended 31 December 2016',
      category: 'Announcements',
    },
    {
      id: 39,
      date: '29 January 2017',
      title: 'Termination of Financial Adviser Agreement',
      category: 'Announcements',
    },
    {
      id: 40,
      date: '21 September 2016',
      title: 'Half-year report 2016',
      category: 'Announcements',
    },
    {
      id: 41,
      date: '08 July 2016',
      title: 'Results of 2016 AGM',
      category: 'Announcements',
    },
    {
      id: 42,
      date: '08 July 2016',
      title: 'Resolutions passed on 2016 AGM',
      category: 'Announcements',
    },
    {
      id: 43,
      date: '10 June 2016',
      title: 'Davictus PLC - 2016 AGM Notice',
      category: 'Announcements',
    },
    {
      id: 44,
      date: '29 April 2016',
      title: 'Annual Report 2015',
      category: 'Announcements',
    },
    {
      id: 45,
      date: '29 April 2016',
      title: 'Final Results For The Period Ended 31 December 2015',
      category: 'Announcements',
    },
    {
      id: 46,
      date: '29 January 2016',
      title: 'Admission to Trading and First Day of Dealings',
      category: 'Announcements',
    },
    {
      id: 47,
      date: '26 January 2016',
      title: 'Prospectus - daVictus Placing and Admission',
      category: 'Announcements',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-900 hover:text-blue-800 mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            News & Announcements
          </h1>
          <p className="text-gray-600 mb-8">
            Latest updates and announcements from Davictus
          </p>

          <div className="space-y-3">
            {announcements.map((announcement) => (
              <button
                key={announcement.id}
                onClick={() => onAnnouncementClick(announcement)}
                className="w-full text-left p-6 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg transition-all duration-200 group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="inline-block px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded">
                        {announcement.category}
                      </span>
                      <span className="text-sm text-gray-500">
                        Date: {announcement.date}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-900 transition-colors">
                      {announcement.title}
                    </h3>
                  </div>
                  <div className="text-blue-900 opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="bg-blue-50 border-l-4 border-blue-900 p-6 rounded">
              <h3 className="font-bold text-gray-900 mb-2">
                For More Information
              </h3>
              <p className="text-gray-700">
                Visit our Investor Relations section for detailed financial statements, 
                reports, and other investor information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
