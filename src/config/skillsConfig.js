// Skills configuration extracted from Excel file
export const POINT_MAP = {
  None: 0,
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
  Expert: 4
};

export const SKILL_LEVELS = ['None', 'Beginner', 'Intermediate', 'Advanced', 'Expert'];

// One-but-not-both groups
export const ONE_BUT_NOT_BOTH_GROUPS = [
  {
    id: 'operating-system',
    name: 'Operating System',
    skills: ['mac', 'pc']
  },
  {
    id: 'mobile-platform',
    name: 'Mobile Platform',
    skills: ['iphone-ipad', 'android']
  }
];

// Complete skills data structure
export const SKILLS_CONFIG = {
  categories: [
    {
      id: 'organizing-services',
      name: 'Organizing Services',
      description: 'Core organizing and system setup skills',
      skills: [
        {
          id: 'mac',
          name: 'Mac',
          requiredMinimum: 'Advanced',
          requiredForLevels: [3, 4, 5, 6],
          groupId: 'operating-system'
        },
        {
          id: 'pc',
          name: 'PC',
          requiredMinimum: 'Advanced',
          requiredForLevels: [3, 4, 5, 6],
          groupId: 'operating-system'
        },
        {
          id: 'taxonomy-creation',
          name: 'Taxonomy Creation',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [1, 2, 3, 4, 5, 6]
        },
        {
          id: 'deduplication-software',
          name: 'Deduplication Software',
          requiredMinimum: 'Beginner',
          requiredForLevels: [1, 2, 3, 4, 5, 6]
        },
        {
          id: 'basic-system-setup',
          name: 'Basic System Setup',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [1, 2, 3, 4, 5, 6]
        },
        {
          id: 'internet-accounts',
          name: 'Internet Accounts',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [1, 2, 3, 4, 5, 6]
        },
        {
          id: 'email-setup',
          name: 'Email Setup',
          requiredMinimum: 'Beginner',
          requiredForLevels: [2, 3, 4, 5, 6]
        },
        {
          id: 'contacts',
          name: 'Contacts',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [2, 3, 4, 5, 6]
        },
        {
          id: 'calendars',
          name: 'Calendars',
          requiredMinimum: 'Beginner',
          requiredForLevels: [2, 3, 4, 5, 6]
        },
        {
          id: 'music-media',
          name: 'Music & Media',
          requiredMinimum: 'Beginner',
          requiredForLevels: [2, 3, 4, 5, 6]
        },
        {
          id: 'storage-management',
          name: 'Storage Management',
          requiredMinimum: 'Beginner',
          requiredForLevels: [3, 4, 5, 6]
        }
      ]
    },
    {
      id: 'mobile-devices',
      name: 'Mobile Devices',
      description: 'Mobile device synchronization and setup',
      skills: [
        {
          id: 'iphone-ipad',
          name: 'iPhone/iPad (Sync with Devices, Setup)',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6],
          groupId: 'mobile-platform'
        },
        {
          id: 'android',
          name: 'Android Phone/Tablets (Sync with Devices, Setup)',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6],
          groupId: 'mobile-platform'
        }
      ]
    },
    {
      id: 'cloud',
      name: 'Cloud',
      description: 'Cloud storage services and migration',
      skills: [
        {
          id: 'dedup-clouds',
          name: 'Deduplication Across Clouds',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'gdrive-taxonomy',
          name: 'Google Drive: Setting Up Taxonomy',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [3, 4, 5, 6]
        },
        {
          id: 'gdrive-organize',
          name: 'Google Drive: Organize Files & Folders',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [3, 4, 5, 6]
        },
        {
          id: 'gdrive-migrate-off',
          name: 'Google Drive: Migrating Off Drive',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [3, 4, 5, 6]
        },
        {
          id: 'gdrive-migrate-onto',
          name: 'Google Drive: Migrating Onto Drive',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [3, 4, 5, 6]
        },
        {
          id: 'gdrive-desktop',
          name: 'Google Drive: Using Drive for Desktop',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [3, 4, 5, 6]
        },
        {
          id: 'icloud-taxonomy',
          name: 'iCloud: Setting Up Taxonomy',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'icloud-organize',
          name: 'iCloud: Organize Files & Folders',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'icloud-migrate-off',
          name: 'iCloud: Migrating Off iCloud',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'icloud-migrate-onto',
          name: 'iCloud: Migrating Onto iCloud',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'onedrive-taxonomy',
          name: 'OneDrive: Setting Up Taxonomy',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'onedrive-organize',
          name: 'OneDrive: Organize Files & Folders',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'onedrive-migrate-off',
          name: 'OneDrive: Migrating Off OneDrive',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'onedrive-migrate-onto',
          name: 'OneDrive: Migrating Onto OneDrive',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'dropbox-taxonomy',
          name: 'Dropbox: Setting Up Taxonomy',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'dropbox-organize',
          name: 'Dropbox: Organize Files & Folders',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'dropbox-migrate-off',
          name: 'Dropbox: Migrating Off Dropbox',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'dropbox-migrate-onto',
          name: 'Dropbox: Migrating Onto Dropbox',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'box-taxonomy',
          name: 'Box: Setting Up Taxonomy',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'box-organize',
          name: 'Box: Organize Files & Folders',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'box-migrate-off',
          name: 'Box: Migrating Off Box',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'box-migrate-onto',
          name: 'Box: Migrating Onto Box',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        }
      ]
    },
    {
      id: 'email',
      name: 'Email',
      description: 'Email client management and configuration',
      skills: [
        {
          id: 'gmail',
          name: 'Gmail (Filters, Multiple Accounts, Inbox, Templates)',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [3, 4, 5, 6]
        },
        {
          id: 'outlook-pc',
          name: 'Outlook (PC) (Multiple Accounts, Rules)',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'outlook-mac',
          name: 'Outlook (Mac) (Multiple Accounts, Rules)',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'apple-mail',
          name: 'Apple Mail',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'yahoo-mail',
          name: 'Yahoo Mail',
          requiredMinimum: 'Beginner',
          requiredForLevels: [5, 6]
        },
        {
          id: 'legacy-email',
          name: 'Other Legacy (MSN, Hotmail, Earthlink, etc.)',
          requiredMinimum: 'Beginner',
          requiredForLevels: [5, 6]
        },
        {
          id: 'protonmail',
          name: 'ProtonMail & other Disposable',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        }
      ]
    },
    {
      id: 'media',
      name: 'Media',
      description: 'Photos, music, and video management',
      skills: [
        {
          id: 'gphotos-desktop',
          name: 'Google Photos: Migrate from Desktop',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'gphotos-gdrive',
          name: 'Google Photos: Migrate from Google Drive',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'gphotos-camera',
          name: 'Google Photos: Import from Camera Roll',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'gphotos-mac',
          name: 'Google Photos: Migrate from Mac Photos',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'macphotos-desktop',
          name: 'Mac Photos: Migrate from Desktop',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'macphotos-gphotos',
          name: 'Mac Photos: Migrate from Google Photos',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'macphotos-gdrive',
          name: 'Mac Photos: Migrate from Google Drive',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'macphotos-camera',
          name: 'Mac Photos: Migrate from Camera Roll',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'itunes-dedup',
          name: 'iTunes: Deduplicate and Create Playlists',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'itunes-consolidate',
          name: 'iTunes: Consolidate from Different Drives',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'other-music',
          name: 'Other Music: Deduplicate and Consolidate',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [6]
        },
        {
          id: 'video-organize',
          name: 'Video: Organize',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'video-gphotos',
          name: 'Video: Import to Google Photos',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'video-icloud',
          name: 'Video: Import to iCloud',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'video-youtube',
          name: 'Video: Import to YouTube',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [6]
        }
      ]
    },
    {
      id: 'backup',
      name: 'Backup',
      description: 'Backup solutions and synchronization',
      skills: [
        {
          id: 'timemachine-disk',
          name: 'Time Machine (Hard Disk)',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'timemachine-gdrive',
          name: 'Time Machine sync with Google Drive',
          requiredMinimum: 'Advanced',
          requiredForLevels: [5, 6]
        },
        {
          id: 'timemachine-dropbox',
          name: 'Time Machine sync with Dropbox',
          requiredMinimum: 'Advanced',
          requiredForLevels: [5, 6]
        },
        {
          id: 'timemachine-onedrive',
          name: 'Time Machine sync with OneDrive',
          requiredMinimum: 'Advanced',
          requiredForLevels: [5, 6]
        },
        {
          id: 'pc-backup-disk',
          name: 'PC Backup Software (Hard Disk)',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [4, 5, 6]
        },
        {
          id: 'pc-backup-gdrive',
          name: 'PC Backup sync with Google Drive',
          requiredMinimum: 'Advanced',
          requiredForLevels: [5, 6]
        },
        {
          id: 'pc-backup-dropbox',
          name: 'PC Backup sync with Dropbox',
          requiredMinimum: 'Advanced',
          requiredForLevels: [5, 6]
        },
        {
          id: 'pc-backup-onedrive',
          name: 'PC Backup sync with OneDrive',
          requiredMinimum: 'Advanced',
          requiredForLevels: [5, 6]
        }
      ]
    },
    {
      id: 'workflow',
      name: 'Workflow & Productivity',
      description: 'Productivity tools and automation',
      skills: [
        {
          id: 'notion',
          name: 'Notion (requirements for expert)',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'applescript',
          name: 'AppleScript Automation (requirements for coder)',
          requiredMinimum: 'Advanced',
          requiredForLevels: [6]
        },
        {
          id: 'trello',
          name: 'Trello',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'todoist',
          name: 'Todoist',
          requiredMinimum: 'Intermediate',
          requiredForLevels: [5, 6]
        },
        {
          id: 'slack',
          name: 'Slack',
          requiredMinimum: 'Beginner',
          requiredForLevels: [5, 6]
        },
        {
          id: 'other-productivity',
          name: 'Others',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        }
      ]
    },
    {
      id: 'other-services',
      name: 'Other Services',
      description: 'Additional specialized services',
      skills: [
        {
          id: 'data-recovery',
          name: 'Data Recovery (manage external provider)',
          requiredMinimum: 'Beginner',
          requiredForLevels: [5, 6]
        },
        {
          id: 'hard-drive-consolidation',
          name: 'Hard Drive Consolidation (manage internal team)',
          requiredMinimum: 'Beginner',
          requiredForLevels: [5, 6]
        },
        {
          id: 'tape-consolidation',
          name: 'Photo/VHS tape/video tape consolidation (Memory Fortress)',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'cdrom-conversion',
          name: 'CD-ROM conversion (in-house)',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        }
      ]
    },
    {
      id: 'organizing-tools',
      name: 'Organizing Tools',
      description: 'Specialized software tools for organizing',
      skills: [
        {
          id: 'clean-email',
          name: 'Clean.Email Cleaning Software',
          requiredMinimum: 'Beginner',
          requiredForLevels: [5, 6]
        },
        {
          id: 'trimbox',
          name: 'Trimbox',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'zero-inbox',
          name: 'Other Zero Inbox tools',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'filerev',
          name: 'FileRev',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'multcloud',
          name: 'MultCloud',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'apple-timemachine-tool',
          name: 'Apple Time Machine',
          requiredMinimum: 'Beginner',
          requiredForLevels: [5, 6]
        },
        {
          id: 'carbonite',
          name: 'Carbonite',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'sort-photos',
          name: 'Sort.Photos.app',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'renamer',
          name: 'Renamer',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'prompt-plus',
          name: 'Prompt Plus',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'photo-naminator',
          name: 'Photo Naminator',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'hazel',
          name: 'Hazel',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'folder-tidy',
          name: 'Folder Tidy',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'file-juggler',
          name: 'File Juggler',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'dropit',
          name: 'DropIt',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'cleanmyphone',
          name: 'CleanMyPhone: Careful Cleaner',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'spacedrive',
          name: 'SpaceDrive',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'eagle',
          name: 'Eagle',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'tagspaces',
          name: 'TagSpaces',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'devonthink',
          name: 'DEVONthink',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'pathfinder',
          name: 'PATHFINDER',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'tidy-up-6',
          name: 'Tidy Up 6',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'better-finder',
          name: 'A Better Finder Rename',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'name-mangler',
          name: 'Name Mangler',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'photo-mill',
          name: 'Photo Mill',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'adobe-bridge',
          name: 'Adobe Bridge',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'exiftool',
          name: 'ExifTool',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'metaimage',
          name: 'MetaImage',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'graphic-converter',
          name: 'GraphicConverter',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'photo-mechanic',
          name: 'Photo Mechanic',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'xnview',
          name: 'XnView MP',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        },
        {
          id: 'faststone',
          name: 'FastStone Image Viewer',
          requiredMinimum: 'Beginner',
          requiredForLevels: [6]
        }
      ]
    }
  ]
};

// Regional pay rates
export const PAY_RATES = {
  'US Northeast': { level1: 25, level6: 55 },
  'US Southeast': { level1: 23, level6: 45 },
  'US South': { level1: 20, level6: 40 },
  'US Midwest': { level1: 20, level6: 40 },
  'US North': { level1: 20, level6: 40 },
  'US Northwest': { level1: 22, level6: 50 },
  'US Southwest': { level1: 22, level6: 50 },
  'Canada': { level1: 25, level6: 55 },
  'Europe': { level1: 27, level6: 55 }
};

export const REGIONS = Object.keys(PAY_RATES);
