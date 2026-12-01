globalThis.sentinelSeed = {
  "statuses": [
    "Open",
    "Investigating",
    "Resolved",
    "Closed"
  ],
  "priorities": [
    "Low",
    "Medium",
    "High",
    "Critical"
  ],
  "analysts": [
    {
      "analyst_id": 1,
      "first_name": "Luis",
      "last_name": "Rivera",
      "email": "luis.rivera@example.com",
      "shift": "Day"
    },
    {
      "analyst_id": 2,
      "first_name": "Maya",
      "last_name": "Chen",
      "email": "maya.chen@example.com",
      "shift": "Evening"
    },
    {
      "analyst_id": 3,
      "first_name": "Jordan",
      "last_name": "Lee",
      "email": "jordan.lee@example.com",
      "shift": "Night"
    },
    {
      "analyst_id": 4,
      "first_name": "Sofia",
      "last_name": "Patel",
      "email": "sofia.patel@example.com",
      "shift": "Day"
    },
    {
      "analyst_id": 5,
      "first_name": "Marcus",
      "last_name": "Reed",
      "email": "marcus.reed@example.com",
      "shift": "Evening"
    }
  ],
  "devices": [
    {
      "device_id": 1,
      "hostname": "SOC-LAP-01",
      "ip_address": "10.10.1.11",
      "operating_system": "Windows 11",
      "device_status": "Active"
    },
    {
      "device_id": 2,
      "hostname": "FIN-DESK-02",
      "ip_address": "10.10.1.12",
      "operating_system": "Windows 11",
      "device_status": "Active"
    },
    {
      "device_id": 3,
      "hostname": "WEB-SRV-01",
      "ip_address": "10.10.2.10",
      "operating_system": "Ubuntu 24.04",
      "device_status": "Active"
    },
    {
      "device_id": 4,
      "hostname": "HR-LAP-03",
      "ip_address": "10.10.1.13",
      "operating_system": "Windows 11",
      "device_status": "Active"
    },
    {
      "device_id": 5,
      "hostname": "FILE-SRV-01",
      "ip_address": "10.10.2.20",
      "operating_system": "Windows Server 2022",
      "device_status": "Active"
    },
    {
      "device_id": 6,
      "hostname": "SPARE-LAP-01",
      "ip_address": "10.10.1.99",
      "operating_system": null,
      "device_status": "Inactive"
    }
  ],
  "alerts": [
    {
      "alert_id": 1,
      "device_id": 1,
      "alert_type": "Suspicious login",
      "severity": "High",
      "description": "Repeated failed logins followed by success.",
      "detected_at": "2026-11-01 08:05:00",
      "alert_status": "Reviewed"
    },
    {
      "alert_id": 2,
      "device_id": 1,
      "alert_type": "Malware detection",
      "severity": "Critical",
      "description": "Endpoint tool detected a malicious executable.",
      "detected_at": "2026-11-01 08:10:00",
      "alert_status": "Reviewed"
    },
    {
      "alert_id": 3,
      "device_id": 2,
      "alert_type": "Phishing attachment",
      "severity": "High",
      "description": "User opened an unexpected email attachment.",
      "detected_at": "2026-11-02 10:15:00",
      "alert_status": "Closed"
    },
    {
      "alert_id": 4,
      "device_id": 3,
      "alert_type": "Web attack",
      "severity": "Critical",
      "description": "Repeated SQL injection attempts against login page.",
      "detected_at": "2026-11-03 12:20:00",
      "alert_status": "Reviewed"
    },
    {
      "alert_id": 5,
      "device_id": 5,
      "alert_type": "Large file transfer",
      "severity": "High",
      "description": "Unusual outbound file transfer detected.",
      "detected_at": "2026-11-03 13:00:00",
      "alert_status": "New"
    },
    {
      "alert_id": 6,
      "device_id": 4,
      "alert_type": "Port scan",
      "severity": "Medium",
      "description": "Multiple connection attempts to internal ports.",
      "detected_at": "2026-11-04 09:00:00",
      "alert_status": "Closed"
    },
    {
      "alert_id": 7,
      "device_id": 2,
      "alert_type": "Blocked website",
      "severity": "Low",
      "description": null,
      "detected_at": "2026-11-05 14:30:00",
      "alert_status": "New"
    },
    {
      "alert_id": 8,
      "device_id": 5,
      "alert_type": "Suspicious PowerShell",
      "severity": "High",
      "description": "Encoded command executed on file server.",
      "detected_at": "2026-11-05 15:00:00",
      "alert_status": "Reviewed"
    }
  ],
  "incidents": [
    {
      "incident_id": 1,
      "analyst_id": 1,
      "title": "Compromised laptop",
      "description": "Investigate login and malware alerts.",
      "priority": "Critical",
      "incident_status": "Investigating",
      "opened_at": "2026-11-01 08:20:00",
      "closed_at": null
    },
    {
      "incident_id": 2,
      "analyst_id": 2,
      "title": "Phishing investigation",
      "description": "Review attachment and user activity.",
      "priority": "High",
      "incident_status": "Closed",
      "opened_at": "2026-11-02 10:30:00",
      "closed_at": "2026-11-02 16:00:00"
    },
    {
      "incident_id": 3,
      "analyst_id": 3,
      "title": "Web application attack",
      "description": "Review web requests and server logs.",
      "priority": "Critical",
      "incident_status": "Investigating",
      "opened_at": "2026-11-03 12:30:00",
      "closed_at": null
    },
    {
      "incident_id": 4,
      "analyst_id": 1,
      "title": "Possible data exfiltration",
      "description": "Review file transfer and related execution.",
      "priority": "High",
      "incident_status": "Open",
      "opened_at": "2026-11-03 13:15:00",
      "closed_at": null
    },
    {
      "incident_id": 5,
      "analyst_id": 4,
      "title": "Internal scanning activity",
      "description": "Scan identified as an approved assessment.",
      "priority": "Medium",
      "incident_status": "Resolved",
      "opened_at": "2026-11-04 09:15:00",
      "closed_at": null
    },
    {
      "incident_id": 6,
      "analyst_id": 2,
      "title": "Manually reported activity",
      "description": null,
      "priority": "Low",
      "incident_status": "Open",
      "opened_at": "2026-11-06 11:00:00",
      "closed_at": null
    }
  ],
  "links": [
    {
      "incident_id": 1,
      "alert_id": 1,
      "linked_at": "2026-11-01 08:25:00"
    },
    {
      "incident_id": 1,
      "alert_id": 2,
      "linked_at": "2026-11-01 08:26:00"
    },
    {
      "incident_id": 2,
      "alert_id": 3,
      "linked_at": "2026-11-02 10:35:00"
    },
    {
      "incident_id": 3,
      "alert_id": 4,
      "linked_at": "2026-11-03 12:35:00"
    },
    {
      "incident_id": 4,
      "alert_id": 5,
      "linked_at": "2026-11-03 13:20:00"
    },
    {
      "incident_id": 4,
      "alert_id": 1,
      "linked_at": "2026-11-03 13:25:00"
    },
    {
      "incident_id": 5,
      "alert_id": 6,
      "linked_at": "2026-11-04 09:20:00"
    },
    {
      "incident_id": 4,
      "alert_id": 8,
      "linked_at": "2026-11-05 15:10:00"
    },
    {
      "incident_id": 1,
      "alert_id": 8,
      "linked_at": "2026-11-05 15:15:00"
    },
    {
      "incident_id": 3,
      "alert_id": 8,
      "linked_at": "2026-11-05 15:20:00"
    }
  ]
};
