import Papa from 'papaparse';

// Replace with the actual Google Sheet ID once created
// Make sure the sheet is published to the web (File > Share > Publish to web)
const SHEET_ID = process.env.GOOGLE_SHEET_ID || '1_mock_sheet_id_here_replace_me';

interface BaseRecord {
  id: string;
}

export interface NewsItem extends BaseRecord {
  title: string;
  date: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: string;
}

export interface EventItem extends BaseRecord {
  title: string;
  date: string;
  location: string;
  description: string;
  registrationUrl: string;
  imageUrl: string;
}

export interface CommitteeMember extends BaseRecord {
  name: string;
  role: string;
  imageUrl: string;
}

/**
 * Fetches data from a specific sheet tab by name and parses the CSV.
 * Uses Next.js fetch with revalidation strategy.
 */
async function fetchSheetData<T>(sheetName: string): Promise<T[]> {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;

  try {
    const response = await fetch(url, {
      next: { revalidate: 60 }, // Revalidate every 60 seconds (ISR)
    });

    if (!response.ok) {
      console.warn(`Failed to fetch sheet ${sheetName}: ${response.statusText}`);
      return [];
    }

    const csvText = await response.text();

    // In case the sheet is not public, it returns HTML (Google Sign-in page).
    // Let's do a simple check.
    if (csvText.trim().startsWith('<!DOCTYPE html>')) {
      console.warn(`Sheet ${sheetName} is not public or does not exist.`);
      return [];
    }

    return new Promise((resolve) => {
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          resolve(results.data as T[]);
        },
        error: (error: Error) => {
          console.error(`Error parsing CSV for ${sheetName}:`, error);
          resolve([]);
        }
      });
    });
  } catch (error) {
    console.error(`Network error fetching sheet ${sheetName}:`, error);
    return [];
  }
}

// -------------------------------------------------------------
// Mock Data Fallbacks (for robust local development)
// -------------------------------------------------------------

const mockNews: NewsItem[] = [
  {
    id: '6',
    title: 'เปิดรับสมัครเลือกตั้งผู้นำนักศึกษา ปีการศึกษา 2569',
    date: '2026-02-25',
    excerpt: 'โอกาสที่จะเปลี่ยน "พลังนักศึกษา" ให้เป็น "การพัฒนา" มาถึงแล้ว! มหาวิทยาลัยราชภัฏบ้านสมเด็จเจ้าพระยา เปิดรับสมัครนักศึกษาเพื่อสมัครรับเลือกตั้งผู้นำนักศึกษา',
    content: 'โอกาสที่จะเปลี่ยน "พลังนักศึกษา" ให้เป็น "การพัฒนา" มาถึงแล้ว!\n\nมหาวิทยาลัยราชภัฏบ้านสมเด็จเจ้าพระยา เปิดรับสมัคร นักศึกษา เพื่อสมัครรับเลือกตั้งผู้นำนักศึกษา ประจำปีการศึกษา 2569\n\n1) ประธานสภานักศึกษา\n2) นายกองค์การนักศึกษา\n3) นายกสโมสรนักศึกษาคณะครุศาสตร์\n4) นายกสโมสรนักศึกษาคณะมนุษยศาสตร์และสังคมศาสตร์\n5) นายกสโมสรนักศึกษาคณะวิทยาการจัดการ\n6) นายกสโมสรนักศึกษาคณะวิทยาศาสตร์และเทคโนโลยี\n7) นายกสโมสรนักศึกษาวิทยาลัยการดนตรี\n8) นายกสโมสรนักศึกษาคณะวิศวกรรมศาสตร์และเทคโนโลยีอุตสาหกรรม\n9) นายกสโมสรนักศึกษาคณะสหเวชศาสตร์\n\n📝 รับสมัคร วันที่ 24 กุมภาพันธ์ - 2 มีนาคม 2569\n\n📍 สถานที่รับสมัคร\n1) การรับสมัคร นายกองค์การนักศึกษา สมัครได้ที่ สำนักบริหารกิจการนักศึกษา (อาคาร 1 ชั้น 2M)\n2) การรับสมัคร นายกสโมสรนักศึกษา สมัครได้ที่ รองคณบดีฝ่ายกิจการนักศึกษาของคณะที่ตนสังกัด\n\n📂 ดาวน์โหลดใบสมัครและดูรายละเอียดเพิ่มเติมได้ที่ https://link.bsru.ac.th/loi\nหรือติดต่อสอบถามที่: สำนักบริหารกิจการนักศึกษา อาคาร 1 ชั้น 2M',
    imageUrl: 'https://i.postimg.cc/z3vRtS73/639803492-1319950906830536-919718613158378514-n.jpg',
    category: 'PR'
  },
  {
    id: '1',
    title: 'Welcome to the New Science Club Website',
    date: '2026-02-25',
    excerpt: 'We have completely revamped our online presence to serve you better.',
    content: 'Welcome to our brand new website! Here you can find all the latest news, upcoming events, and important information about the Faculty of Science student club.',
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=800&auto=format&fit=crop',
    category: 'PR'
  },
  {
    id: '2',
    title: 'Midterm Exam Archive Updated',
    date: '2026-02-20',
    excerpt: 'Check out the newly updated past exam repository for freshmen.',
    content: 'We have updated the biology and chemistry past exams for the upcoming midterm. Head over to our study resources link to access them.',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop',
    category: 'Academic'
  },
  {
    id: '3',
    title: 'Science Week 2026 Recap',
    date: '2026-02-15',
    excerpt: 'A look back at the most exciting Science Week yet with over 500 participants.',
    content: 'Science Week 2026 was a massive success. From the chemistry magic show to the robotics competition, students from all departments came together to celebrate science. Special thanks to all volunteers and sponsors.',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop',
    category: 'Activity'
  },
  {
    id: '4',
    title: 'Python for Scientists Workshop Series',
    date: '2026-02-10',
    excerpt: 'A 4-week hands-on workshop covering data analysis with Python and Jupyter.',
    content: 'Join our workshop series every Saturday in March. Topics include NumPy, Pandas, Matplotlib, and basic machine learning. No prior programming experience required. Laptops will be provided.',
    imageUrl: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=800&auto=format&fit=crop',
    category: 'Workshop'
  },
  {
    id: '5',
    title: 'New Club Merchandise Available',
    date: '2026-02-05',
    excerpt: 'Get your limited edition Science Club hoodie and lab coat now.',
    content: 'Our new merchandise line is here! This batch includes premium hoodies, lab coats with the club logo, and enamel pins. Available at the club office or order online through our Google Form.',
    imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    category: 'PR'
  }
];

const mockEvents: EventItem[] = [
  {
    id: '1',
    title: 'Science Freshmen Orientation 2026',
    date: '2026-06-15',
    location: 'Main Auditorium',
    description: 'Join us for the annual orientation to welcome the new batch of science students! Meet your seniors, learn about faculty resources, and have fun with icebreaker activities.',
    registrationUrl: 'https://forms.gle/mockurl1',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Hackathon: Code for Science',
    date: '2026-07-10',
    location: 'Computer Lab 3',
    description: 'A 24-hour hackathon to build solutions for scientific research problems. Teams of 3-5 students will compete for prizes worth over 10,000 THB.',
    registrationUrl: 'https://forms.gle/mockurl2',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Guest Lecture: AI in Modern Biology',
    date: '2026-08-05',
    location: 'SC-1 Lecture Hall A',
    description: 'Distinguished Professor Dr. Kanya Siriwan will present on the latest applications of artificial intelligence in biological research, from protein folding to drug discovery.',
    registrationUrl: 'https://forms.gle/mockurl3',
    imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '4',
    title: 'Science Club Sports Day',
    date: '2026-09-20',
    location: 'University Sports Complex',
    description: 'Annual inter-department sports competition! Compete in badminton, futsal, volleyball, and more. Earn points for your department and win awesome prizes.',
    registrationUrl: 'https://forms.gle/mockurl4',
    imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop'
  }
];

const mockCommittee: CommitteeMember[] = [
  {
    id: '1',
    name: 'Somchai Jaidee',
    role: 'President',
    imageUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Somchai'
  },
  {
    id: '2',
    name: 'Somsri Rakdee',
    role: 'Vice President (Activities)',
    imageUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Somsri'
  },
  {
    id: '3',
    name: 'Wutthipong Chaichuay',
    role: 'Secretary',
    imageUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wutthipong'
  },
  {
    id: '4',
    name: 'Nattaya Suwanprasert',
    role: 'Treasurer',
    imageUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nattaya'
  },
  {
    id: '5',
    name: 'Parit Kongsuk',
    role: 'Vice President (Academic)',
    imageUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Parit'
  },
  {
    id: '6',
    name: 'Kanokwan Thongdee',
    role: 'PR & Communications',
    imageUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kanokwan'
  }
]

// -------------------------------------------------------------
// Exported Data Fetchers
// -------------------------------------------------------------

export async function getNews(): Promise<NewsItem[]> {
  if (process.env.USE_MOCK_DATA === 'true' || SHEET_ID.includes('replace_me')) {
    return mockNews;
  }
  return fetchSheetData<NewsItem>('News');
}

export async function getNewsById(id: string): Promise<NewsItem | undefined> {
  const news = await getNews();
  return news.find((item) => String(item.id) === String(id));
}

export async function getEvents(): Promise<EventItem[]> {
  // Always sort events by date
  let events = process.env.USE_MOCK_DATA === 'true' || SHEET_ID.includes('replace_me')
    ? mockEvents
    : await fetchSheetData<EventItem>('Events');

  return events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export async function getEventById(id: string): Promise<EventItem | undefined> {
  const events = await getEvents();
  return events.find((item) => String(item.id) === String(id));
}

export async function getCommittee(): Promise<CommitteeMember[]> {
  if (process.env.USE_MOCK_DATA === 'true' || SHEET_ID.includes('replace_me')) {
    return mockCommittee;
  }
  return fetchSheetData<CommitteeMember>('Committee');
}
