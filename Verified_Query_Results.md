# Verified MySQL Query Results

These results were exported by MySQL 8.0.46 while executing the same database creation, INSERT, and SELECT statements in assignment2.sql. All 17 SELECT statements ran without errors. These tables document verification; the assignment still requires actual Workbench screenshots in README.md.

## Q01: ANALYST: list all analysts

Returned **5 rows**.

| analyst_id | first_name | last_name | email | shift |
| --- | --- | --- | --- | --- |
| 1 | Luis | Rivera | luis.rivera@example.com | Day |
| 2 | Maya | Chen | maya.chen@example.com | Evening |
| 3 | Jordan | Lee | jordan.lee@example.com | Night |
| 4 | Sofia | Patel | sofia.patel@example.com | Day |
| 5 | Marcus | Reed | marcus.reed@example.com | Evening |

## Q02: ANALYST: find day-shift analysts

Returned **2 rows**.

| analyst_id | first_name | last_name | shift |
| --- | --- | --- | --- |
| 4 | Sofia | Patel | Day |
| 1 | Luis | Rivera | Day |

## Q03: ANALYST: count analysts on each shift

Returned **3 rows**.

| shift | analyst_count |
| --- | --- |
| Day | 2 |
| Evening | 2 |
| Night | 1 |

## Q04: DEVICE: list all devices

Returned **6 rows**.

| device_id | hostname | ip_address | operating_system | device_status |
| --- | --- | --- | --- | --- |
| 1 | SOC-LAP-01 | 10.10.1.11 | Windows 11 | Active |
| 2 | FIN-DESK-02 | 10.10.1.12 | Windows 11 | Active |
| 3 | WEB-SRV-01 | 10.10.2.10 | Ubuntu 24.04 | Active |
| 4 | HR-LAP-03 | 10.10.1.13 | Windows 11 | Active |
| 5 | FILE-SRV-01 | 10.10.2.20 | Windows Server 2022 | Active |
| 6 | SPARE-LAP-01 | 10.10.1.99 | NULL | Inactive |

## Q05: DEVICE: find active Windows devices

Returned **4 rows**.

| device_id | hostname | operating_system |
| --- | --- | --- |
| 5 | FILE-SRV-01 | Windows Server 2022 |
| 2 | FIN-DESK-02 | Windows 11 |
| 4 | HR-LAP-03 | Windows 11 |
| 1 | SOC-LAP-01 | Windows 11 |

## Q06: DEVICE: count devices by status

Returned **2 rows**.

| device_status | device_count |
| --- | --- |
| Active | 5 |
| Inactive | 1 |

## Q07: ALERT: list all alerts

Returned **8 rows**.

| alert_id | device_id | alert_type | severity | description | detected_at | alert_status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | Suspicious login | High | Repeated failed logins followed by success. | 2026-11-01 08:05:00 | Reviewed |
| 2 | 1 | Malware detection | Critical | Endpoint tool detected a malicious executable. | 2026-11-01 08:10:00 | Reviewed |
| 3 | 2 | Phishing attachment | High | User opened an unexpected email attachment. | 2026-11-02 10:15:00 | Closed |
| 4 | 3 | Web attack | Critical | Repeated SQL injection attempts against login page. | 2026-11-03 12:20:00 | Reviewed |
| 5 | 5 | Large file transfer | High | Unusual outbound file transfer detected. | 2026-11-03 13:00:00 | New |
| 6 | 4 | Port scan | Medium | Multiple connection attempts to internal ports. | 2026-11-04 09:00:00 | Closed |
| 7 | 2 | Blocked website | Low | NULL | 2026-11-05 14:30:00 | New |
| 8 | 5 | Suspicious PowerShell | High | Encoded command executed on file server. | 2026-11-05 15:00:00 | Reviewed |

## Q08: ALERT: find high and critical alerts awaiting review

Returned **1 rows**.

| alert_id | device_id | alert_type | severity | alert_status |
| --- | --- | --- | --- | --- |
| 5 | 5 | Large file transfer | High | New |

## Q09: ALERT: count alerts by severity

Returned **4 rows**.

| severity | alert_count |
| --- | --- |
| High | 4 |
| Critical | 2 |
| Low | 1 |
| Medium | 1 |

## Q10: INCIDENT: list all incidents

Returned **6 rows**.

| incident_id | analyst_id | title | description | priority | incident_status | opened_at | closed_at |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | Compromised laptop | Investigate login and malware alerts. | Critical | Investigating | 2026-11-01 08:20:00 | NULL |
| 2 | 2 | Phishing investigation | Review attachment and user activity. | High | Closed | 2026-11-02 10:30:00 | 2026-11-02 16:00:00 |
| 3 | 3 | Web application attack | Review web requests and server logs. | Critical | Investigating | 2026-11-03 12:30:00 | NULL |
| 4 | 1 | Possible data exfiltration | Review file transfer and related execution. | High | Open | 2026-11-03 13:15:00 | NULL |
| 5 | 4 | Internal scanning activity | Scan identified as an approved assessment. | Medium | Resolved | 2026-11-04 09:15:00 | NULL |
| 6 | 2 | Manually reported activity | NULL | Low | Open | 2026-11-06 11:00:00 | NULL |

## Q11: INCIDENT: find open and investigating incidents

Returned **4 rows**.

| incident_id | analyst_id | title | priority | incident_status |
| --- | --- | --- | --- | --- |
| 1 | 1 | Compromised laptop | Critical | Investigating |
| 3 | 3 | Web application attack | Critical | Investigating |
| 4 | 1 | Possible data exfiltration | High | Open |
| 6 | 2 | Manually reported activity | Low | Open |

## Q12: INCIDENT: count incidents by status

Returned **4 rows**.

| incident_status | incident_count |
| --- | --- |
| Investigating | 2 |
| Open | 2 |
| Closed | 1 |
| Resolved | 1 |

## Q13: INCIDENT_ALERT: list all links

Returned **10 rows**.

| incident_id | alert_id | linked_at |
| --- | --- | --- |
| 1 | 1 | 2026-11-01 08:25:00 |
| 1 | 2 | 2026-11-01 08:26:00 |
| 1 | 8 | 2026-11-05 15:15:00 |
| 2 | 3 | 2026-11-02 10:35:00 |
| 3 | 4 | 2026-11-03 12:35:00 |
| 3 | 8 | 2026-11-05 15:20:00 |
| 4 | 1 | 2026-11-03 13:25:00 |
| 4 | 5 | 2026-11-03 13:20:00 |
| 4 | 8 | 2026-11-05 15:10:00 |
| 5 | 6 | 2026-11-04 09:20:00 |

## Q14: INCIDENT_ALERT: find alerts linked to incident 4

Returned **3 rows**.

| incident_id | alert_id | linked_at |
| --- | --- | --- |
| 4 | 5 | 2026-11-03 13:20:00 |
| 4 | 1 | 2026-11-03 13:25:00 |
| 4 | 8 | 2026-11-05 15:10:00 |

## Q15: INCIDENT_ALERT: count linked incidents per alert

Returned **7 rows**.

| alert_id | linked_incident_count |
| --- | --- |
| 8 | 3 |
| 1 | 2 |
| 2 | 1 |
| 3 | 1 |
| 4 | 1 |
| 5 | 1 |
| 6 | 1 |

## Q16: JOIN: show incident analysts and related alert devices

Returned **10 rows**.

| incident_id | title | assigned_analyst | alert_id | alert_type | hostname |
| --- | --- | --- | --- | --- | --- |
| 1 | Compromised laptop | Luis Rivera | 1 | Suspicious login | SOC-LAP-01 |
| 1 | Compromised laptop | Luis Rivera | 2 | Malware detection | SOC-LAP-01 |
| 1 | Compromised laptop | Luis Rivera | 8 | Suspicious PowerShell | FILE-SRV-01 |
| 2 | Phishing investigation | Maya Chen | 3 | Phishing attachment | FIN-DESK-02 |
| 3 | Web application attack | Jordan Lee | 4 | Web attack | WEB-SRV-01 |
| 3 | Web application attack | Jordan Lee | 8 | Suspicious PowerShell | FILE-SRV-01 |
| 4 | Possible data exfiltration | Luis Rivera | 1 | Suspicious login | SOC-LAP-01 |
| 4 | Possible data exfiltration | Luis Rivera | 5 | Large file transfer | FILE-SRV-01 |
| 4 | Possible data exfiltration | Luis Rivera | 8 | Suspicious PowerShell | FILE-SRV-01 |
| 5 | Internal scanning activity | Sofia Patel | 6 | Port scan | HR-LAP-03 |

## Q17: GROUP BY and HAVING: find incidents with two or more alerts

Returned **3 rows**.

| incident_id | title | alert_count |
| --- | --- | --- |
| 1 | Compromised laptop | 3 |
| 4 | Possible data exfiltration | 3 |
| 3 | Web application attack | 2 |

