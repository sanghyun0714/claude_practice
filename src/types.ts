import { 
  Home, 
  PlayCircle, 
  Waves, 
  Library, 
  Compass, 
  Plus, 
  Bookmark, 
  User,
  Cast,
  Bell,
  Search,
  MoreVertical,
  ThumbsUp,
  Share2,
  Download,
  PlusSquare,
  Settings,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Pause,
  Volume2,
  Sparkles,
  ChevronDown,
  Heart,
  MessageCircle
} from 'lucide-react';

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  timestamp: string;
  description?: string;
  subscribers?: string;
  likes?: string;
}

export const CATEGORIES = ["All", "Philosophy", "Space Tech", "Documentaries", "Future", "AI", "Physics", "Design"];

export const VIDEOS: Video[] = [
  {
    id: "1",
    title: "The James Webb Telescope: Everything We've Found So Far",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmoDcAAuwXYEd-eYBz2u5wgNh6LGYrTU5QJ_qcEDl4BfyA8EE51UFWUUHHvAH834urDpA8DcPBeXWsAebMhtO-SzLfe0mAKCLSQUi6EYjN7WhV1igXNrugXtHxSfd29Ry1Km91vfTlWLs3chOu40dwal3eEZcrZ9oI98B3MWnxR3xM-mmJX371_4-Y9XPoC3Pk92cdThyzX9zlPq2mksHSk6qcLFBwH_BAjrfRDd6MY4G8718H9DWZKI2QjG1cLtPz7nKZ97NTFQ",
    duration: "15:24",
    channelName: "Cosmos Daily",
    channelAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFKnzKf4RhRy0kSYcKt4wIr16-5L3hFqQj29ZNS0AQrctY5yfNwhACYkEO1rboquNmTnViRiUHfq_mEOp9lOeAmvtHnth3RftwcoTLHPji8BFw-OX_x9b7oxssx5ZuJpef3-0r3P3VSaAyoNlXrgKkrtwWs8IJzni96WPubn646a2Aib2HLGe7wohAljmyM43H7uCa6Ve513F_PIT_VE8eJpFYJjl3ePmPNjg8gNjJkYNLu4bSI07ebRtlYj-_58wfPz6Qm7gLOw",
    views: "1.2M",
    timestamp: "2 days ago",
    description: "In this episode, we dive deep into the architectural challenges of building the first permanent habitats on the red planet. Join us as we explore the...",
    subscribers: "8.4M",
    likes: "42k"
  },
  {
    id: "2",
    title: "Is Moore's Law Actually Dead? The Future of Silicon",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuDh5CnRi_sx6PPsdb59qjV_zQrV5fLTYlEoWMM-f2jXNVxAB3_KuujpbNkPzywSGFdXPAbC6FQZrHdQ1TR9TH4jJhG5sFbUyGQIfOWfW0LVBEm29TPALRkULGRieYFsESlFR748FWWjVOgXRnyFIpJYcoEXt-bNHK5dUxFScs_XgTrW8hkAYk6av4_5N8HpzlrEWj_k3jRMXfJpDVVf1bAoEnM22ZjXg_EFdG70Mz7KcoxR3XtX95hqojzuPYRmboz4sjK7vRayTA",
    duration: "24:10",
    channelName: "Tech Chronicles",
    channelAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDG7r-qjOJbak9xP-BoTutow2Um0l9A-4QTatCNajwi7TQtJYuV6SgKa_noyhlNrHVZVZtrBzcm2zu-lUSi9TcS58huT0Yrb82E3BNZi4YQBs_W5WCrx7uOXuSb0cruuWNC5TUDz2yjm-N5AoQ0Io9AN4Ka8j5ZskNJe6cIh_yn-kZ_C14R2vml_KLb07oNiDIMvM_ZSpJ5Y2Uxug60e_4FH0QQ0JvAeVH-OkRczC8wCxcBf9_uSC1Elp6jd6OhwiArWqfBCb2ong",
    views: "450K",
    timestamp: "8 hours ago"
  },
  {
    id: "3",
    title: "The Hidden Math Behind Modern Architecture",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhd46JuWSGfR8CR-tojCZp503UEsGxD94rTipW9lqlqQ38yt0egYinu3WhhsaiwhifTLN4MPksdNa0drHBAiu5kuO6pLwfuxAC09IlkCHzp1HZ2iAgPPADOgpc_elaA3iZfJazfQxOaRNS4UtwWzK0hJof9Nwiax_Ap5s9_HKFOUfPDC0VFyf7hhiS71VMN2t1nerOnnd1DkmM0YSy9Q2Z6FxZ2218NhUxSTcsTjbgzvKSp2uaR-YFMjITttlsYOIn2KbgeWSU_A",
    duration: "12:05",
    channelName: "Design Lab",
    channelAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaXVngOaDhWqmeMpQVTG5P-rgpBrzgljOm9WKyZ1TRXi10QK7B5w2eB12VbJQbn3PqiWIBfB4_OYkNMC0sdSBIXpMnpe33h3P1zCR7gBh5-GISUDUC2fC4rqeB45mb0ftBZTYBmLzg-w5GmJX77WvXTrF-HRsCcW13DNIGyhw8p4IzWU83yrVNPySdvyFMOGjJ-851bAocge0Ai0S7mc--Hn-N0FGtfJpTWMQzBezVjfPkOkunk9MJsPnUXSlHc-QBYAEF16ZVaA",
    views: "89K",
    timestamp: "1 day ago"
  }
];

export const RELATED_VIDEOS: Video[] = [
  {
    id: "4",
    title: "The Physics of Interstellar Travel",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgrmYh10snKDd-d9uGnvDP4JeeuI3n9jLa_7PaGlqOXJ7NodtRAVkAGfmADgilCgj5eJRnPMU8d248U_Drjs_bGcF9mOwCSlifWh9pSZkIOEcTaUBP0A1lq8MQSyPlGcjFmDJbg1MXb1560PXi_22gdOAGe7-60PA8DItVw4oRnIm6iVPu52LHYeK9Nbpdh2n9fWUxT6G_K7iqWy5erBG_qj1JonkDdgNLO5kp_xfDHzMnlHrd_iS2iGp5qNBzt6y0B0Tr6IEhYw",
    duration: "18:45",
    channelName: "Science Hub",
    channelAvatar: "",
    views: "4.5M",
    timestamp: "1 week ago"
  },
  {
    id: "5",
    title: "Living on the Moon: Challenges of Lunar Dust",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuCV1JfSCqUeu61DaGFMnsGtshkhGfxUViJaGDA-EysFQrAB8ArBpX6gUNfCoMFeButH7bh2ayVacJUTfUlBJhMWrFBrasYI4uUpreFA4FCkL8FUS4wHmc9e8hcSUAI-5TMlevJiyeXwdwzOegJzU7eccl6QqE4uIjd0Rljki5il2tf77LPiop_PyKKUrp0WKfoKWR8blF0fqxbKVXcfp4_GhcQBy---nf862bw52xJu1iIL0WSofE5uZKZgBkZk6tgOqQx_jDgi3w",
    duration: "14:20",
    channelName: "Galactic Horizons",
    channelAvatar: "",
    views: "890k",
    timestamp: "3 days ago"
  }
];
