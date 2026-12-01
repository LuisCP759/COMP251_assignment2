-- COMP251 Assignment 2: Cybersecurity Incident Management
-- All records are fictional. Requires MySQL 8.0.16 or newer for CHECK enforcement.
-- Run setup once in a connection where this schema does not already exist.
-- No DROP or DELETE commands are used. To repeat results, run Q01-Q17 only.

-- S01 - Create database
CREATE DATABASE cybersecurity_incident_management
    CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE cybersecurity_incident_management;

-- S02 - Create ANALYST table
CREATE TABLE ANALYST (
    analyst_id INT NOT NULL AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    shift VARCHAR(20) NOT NULL,
    PRIMARY KEY (analyst_id),
    CONSTRAINT uq_analyst_email UNIQUE (email),
    CONSTRAINT chk_analyst_shift CHECK (shift IN ('Day', 'Evening', 'Night'))
) ENGINE=InnoDB;

-- S03 - Create DEVICE table
CREATE TABLE DEVICE (
    device_id INT NOT NULL AUTO_INCREMENT,
    hostname VARCHAR(100) NOT NULL,
    ip_address VARCHAR(45) NOT NULL,
    operating_system VARCHAR(50) NULL,
    device_status VARCHAR(20) NOT NULL,
    PRIMARY KEY (device_id),
    CONSTRAINT uq_device_hostname UNIQUE (hostname),
    CONSTRAINT chk_device_status CHECK (device_status IN ('Active', 'Inactive'))
) ENGINE=InnoDB;

-- S04 - Create ALERT table
CREATE TABLE ALERT (
    alert_id INT NOT NULL AUTO_INCREMENT,
    device_id INT NOT NULL,
    alert_type VARCHAR(100) NOT NULL,
    severity VARCHAR(10) NOT NULL,
    description VARCHAR(255) NULL,
    detected_at DATETIME NOT NULL,
    alert_status VARCHAR(20) NOT NULL,
    PRIMARY KEY (alert_id),
    CONSTRAINT fk_alert_device FOREIGN KEY (device_id)
        REFERENCES DEVICE (device_id) ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT chk_alert_severity CHECK (severity IN ('Low', 'Medium', 'High', 'Critical')),
    CONSTRAINT chk_alert_status CHECK (alert_status IN ('New', 'Reviewed', 'Closed'))
) ENGINE=InnoDB;

-- S05 - Create INCIDENT table
CREATE TABLE INCIDENT (
    incident_id INT NOT NULL AUTO_INCREMENT,
    analyst_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description VARCHAR(255) NULL,
    priority VARCHAR(10) NOT NULL,
    incident_status VARCHAR(20) NOT NULL,
    opened_at DATETIME NOT NULL,
    closed_at DATETIME NULL,
    PRIMARY KEY (incident_id),
    CONSTRAINT fk_incident_analyst FOREIGN KEY (analyst_id)
        REFERENCES ANALYST (analyst_id) ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT chk_incident_priority CHECK (priority IN ('Low', 'Medium', 'High', 'Critical')),
    CONSTRAINT chk_incident_status CHECK (incident_status IN ('Open', 'Investigating', 'Resolved', 'Closed')),
    CONSTRAINT chk_incident_dates CHECK (closed_at IS NULL OR closed_at >= opened_at),
    CONSTRAINT chk_incident_closure CHECK (
        (incident_status = 'Closed' AND closed_at IS NOT NULL)
        OR (incident_status <> 'Closed' AND closed_at IS NULL)
    )
) ENGINE=InnoDB;

-- S06 - Create INCIDENT_ALERT associative table
CREATE TABLE INCIDENT_ALERT (
    incident_id INT NOT NULL,
    alert_id INT NOT NULL,
    linked_at DATETIME NOT NULL,
    PRIMARY KEY (incident_id, alert_id),
    CONSTRAINT fk_link_incident FOREIGN KEY (incident_id)
        REFERENCES INCIDENT (incident_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_link_alert FOREIGN KEY (alert_id)
        REFERENCES ALERT (alert_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- S07 - Insert five analysts
INSERT INTO ANALYST (analyst_id, first_name, last_name, email, shift) VALUES
(1, 'Luis', 'Rivera', 'luis.rivera@example.com', 'Day'),
(2, 'Maya', 'Chen', 'maya.chen@example.com', 'Evening'),
(3, 'Jordan', 'Lee', 'jordan.lee@example.com', 'Night'),
(4, 'Sofia', 'Patel', 'sofia.patel@example.com', 'Day'),
(5, 'Marcus', 'Reed', 'marcus.reed@example.com', 'Evening');

-- S08 - Insert six devices
INSERT INTO DEVICE (device_id, hostname, ip_address, operating_system, device_status) VALUES
(1, 'SOC-LAP-01', '10.10.1.11', 'Windows 11', 'Active'),
(2, 'FIN-DESK-02', '10.10.1.12', 'Windows 11', 'Active'),
(3, 'WEB-SRV-01', '10.10.2.10', 'Ubuntu 24.04', 'Active'),
(4, 'HR-LAP-03', '10.10.1.13', 'Windows 11', 'Active'),
(5, 'FILE-SRV-01', '10.10.2.20', 'Windows Server 2022', 'Active'),
(6, 'SPARE-LAP-01', '10.10.1.99', NULL, 'Inactive');

-- S09 - Insert eight alerts
INSERT INTO ALERT (alert_id, device_id, alert_type, severity, description, detected_at, alert_status) VALUES
(1, 1, 'Suspicious login', 'High', 'Repeated failed logins followed by success.', '2026-11-01 08:05:00', 'Reviewed'),
(2, 1, 'Malware detection', 'Critical', 'Endpoint tool detected a malicious executable.', '2026-11-01 08:10:00', 'Reviewed'),
(3, 2, 'Phishing attachment', 'High', 'User opened an unexpected email attachment.', '2026-11-02 10:15:00', 'Closed'),
(4, 3, 'Web attack', 'Critical', 'Repeated SQL injection attempts against login page.', '2026-11-03 12:20:00', 'Reviewed'),
(5, 5, 'Large file transfer', 'High', 'Unusual outbound file transfer detected.', '2026-11-03 13:00:00', 'New'),
(6, 4, 'Port scan', 'Medium', 'Multiple connection attempts to internal ports.', '2026-11-04 09:00:00', 'Closed'),
(7, 2, 'Blocked website', 'Low', NULL, '2026-11-05 14:30:00', 'New'),
(8, 5, 'Suspicious PowerShell', 'High', 'Encoded command executed on file server.', '2026-11-05 15:00:00', 'Reviewed');

-- S10 - Insert six incidents
INSERT INTO INCIDENT (incident_id, analyst_id, title, description, priority, incident_status, opened_at, closed_at) VALUES
(1, 1, 'Compromised laptop', 'Investigate login and malware alerts.', 'Critical', 'Investigating', '2026-11-01 08:20:00', NULL),
(2, 2, 'Phishing investigation', 'Review attachment and user activity.', 'High', 'Closed', '2026-11-02 10:30:00', '2026-11-02 16:00:00'),
(3, 3, 'Web application attack', 'Review web requests and server logs.', 'Critical', 'Investigating', '2026-11-03 12:30:00', NULL),
(4, 1, 'Possible data exfiltration', 'Review file transfer and related execution.', 'High', 'Open', '2026-11-03 13:15:00', NULL),
(5, 4, 'Internal scanning activity', 'Scan identified as an approved assessment.', 'Medium', 'Resolved', '2026-11-04 09:15:00', NULL),
(6, 2, 'Manually reported activity', NULL, 'Low', 'Open', '2026-11-06 11:00:00', NULL);

-- S11 - Insert ten incident-alert links
INSERT INTO INCIDENT_ALERT (incident_id, alert_id, linked_at) VALUES
(1, 1, '2026-11-01 08:25:00'),
(1, 2, '2026-11-01 08:26:00'),
(2, 3, '2026-11-02 10:35:00'),
(3, 4, '2026-11-03 12:35:00'),
(4, 5, '2026-11-03 13:20:00'),
(4, 1, '2026-11-03 13:25:00'),
(5, 6, '2026-11-04 09:20:00'),
(4, 8, '2026-11-05 15:10:00'),
(1, 8, '2026-11-05 15:15:00'),
(3, 8, '2026-11-05 15:20:00');

-- Q01 - ANALYST: list all analysts
SELECT * FROM ANALYST ORDER BY analyst_id;

-- Q02 - ANALYST: find day-shift analysts
SELECT analyst_id, first_name, last_name, shift
FROM ANALYST
WHERE shift = 'Day'
ORDER BY last_name, first_name;

-- Q03 - ANALYST: count analysts on each shift
SELECT shift, COUNT(*) AS analyst_count
FROM ANALYST
GROUP BY shift
ORDER BY analyst_count DESC, shift;

-- Q04 - DEVICE: list all devices
SELECT * FROM DEVICE ORDER BY device_id;

-- Q05 - DEVICE: find active Windows devices
SELECT device_id, hostname, operating_system
FROM DEVICE
WHERE device_status = 'Active' AND operating_system LIKE 'Windows%'
ORDER BY hostname;

-- Q06 - DEVICE: count devices by status
SELECT device_status, COUNT(*) AS device_count
FROM DEVICE
GROUP BY device_status
ORDER BY device_status;

-- Q07 - ALERT: list all alerts
SELECT * FROM ALERT ORDER BY alert_id;

-- Q08 - ALERT: find high and critical alerts awaiting review
SELECT alert_id, device_id, alert_type, severity, alert_status
FROM ALERT
WHERE severity IN ('High', 'Critical') AND alert_status = 'New'
ORDER BY detected_at;

-- Q09 - ALERT: count alerts by severity
SELECT severity, COUNT(*) AS alert_count
FROM ALERT
GROUP BY severity
ORDER BY alert_count DESC, severity;

-- Q10 - INCIDENT: list all incidents
SELECT * FROM INCIDENT ORDER BY incident_id;

-- Q11 - INCIDENT: find open and investigating incidents
SELECT incident_id, analyst_id, title, priority, incident_status
FROM INCIDENT
WHERE incident_status IN ('Open', 'Investigating')
ORDER BY opened_at;

-- Q12 - INCIDENT: count incidents by status
SELECT incident_status, COUNT(*) AS incident_count
FROM INCIDENT
GROUP BY incident_status
ORDER BY incident_count DESC, incident_status;

-- Q13 - INCIDENT_ALERT: list all links
SELECT * FROM INCIDENT_ALERT ORDER BY incident_id, alert_id;

-- Q14 - INCIDENT_ALERT: find alerts linked to incident 4
SELECT incident_id, alert_id, linked_at
FROM INCIDENT_ALERT
WHERE incident_id = 4
ORDER BY linked_at;

-- Q15 - INCIDENT_ALERT: count linked incidents per alert
SELECT alert_id, COUNT(*) AS linked_incident_count
FROM INCIDENT_ALERT
GROUP BY alert_id
ORDER BY linked_incident_count DESC, alert_id;

-- Q16 - JOIN: show incident analysts and related alert devices
SELECT i.incident_id, i.title,
       CONCAT(a.first_name, ' ', a.last_name) AS assigned_analyst,
       al.alert_id, al.alert_type, d.hostname
FROM INCIDENT AS i
JOIN ANALYST AS a ON i.analyst_id = a.analyst_id
JOIN INCIDENT_ALERT AS ia ON i.incident_id = ia.incident_id
JOIN ALERT AS al ON ia.alert_id = al.alert_id
JOIN DEVICE AS d ON al.device_id = d.device_id
ORDER BY i.incident_id, al.alert_id;

-- Q17 - GROUP BY and HAVING: find incidents with two or more alerts
SELECT i.incident_id, i.title, COUNT(ia.alert_id) AS alert_count
FROM INCIDENT AS i
JOIN INCIDENT_ALERT AS ia ON i.incident_id = ia.incident_id
GROUP BY i.incident_id, i.title
HAVING COUNT(ia.alert_id) >= 2
ORDER BY alert_count DESC, i.incident_id;
