# Assignment 2 - Database Design Process from start to finish using MySQL Workbench
This assignment will meet the following objectives:

The database will simulate how a Security Operations Center (SOC) manages security alerts, assigns analysts, investigates incidents, and tracks incident response.
Entity	Purpose
ANALYST	Manages cybersecurity analysts
DEVICE	Tracks monitored endpoints and servers
ALERT	Records detected security threats
INCIDENT	Tracks security investigations
INCIDENT_ALERT	Connects alerts to incidents (associative entity)

We'll build each deliverable around the same business rules so that your README, MySQL Workbench diagram, and SQL queries are consistent.


## Requirements
### Deliverable 1 - Introducing Problem Domain and Business Rules that Identify Relationships ( 10 Points)
For this deliverable, you will propose a problem domain and generate business rules that address the problem domain. The business rules you identify will consist of relationships, constraints, and data you will need to collect. Within the readme file for this repository, you will identify each of the entities along with a brief description describing the purpose of the entity and the data the entity will collect, You will also need to identify the relationships between entities and any assumptions or questions someone would have after reading the business description. You will ultimately decide the answer on behalf of the problem domain when you list your assumptions.
When creating the problem domain and ER Diagram, make sure your database contains a **minimum of 4 tables but no more than 9** with at least **one table serving as an associative entity**.

**Deliverable 1 should be documented within the README.md file of your issued repository - Consider drafting in a Word or Google document first and then translating into Markdown language.**

### Deliverable 2 - Creation of MySQL Workbench ER diagram (10 Points)
Using the documentation from Deliverable 1, you will use the business rules to create an ER Diagram within MySQL Workbench. When accomplishing this deliverable, make sure to adhere to the following items below.
1. Make sure all of the relationships are properly structured using bi-directional statements 
2. Make sure column names are marked as null vs. not null.
3. Make sure entities that are considered weak properly cascade when a record from the strong entity is deleted.


### Deliverable 3 - Database querying (10 Points)
For this Deliverable, you will insert data and query your database. You will need to demonstrate your ability to query from each table in your database. Create a file called **assignment2.sql** and add the following queries into the file.  You will need to take a screenshot of the rendered output for each command and place a screenshot of your output beneath each of the queries you identify.  Make sure to place a SQL comment above each command identifying the query.  Whether you create the database schema using the database modeling tool in MySQL workbench or by some other means, you will need to provide the commands used to create the database and related tables.  the images of your repository can be uploaded to the repository and referenced in your README.md file by using this Markdown syntax ```![alt text](URL_TO IMAGE_IN_REPOSITORY)```   In order to make changes to the data, you may need to change the SQL Editor settings.  You can do this by navigating to EDIT -> SQL Editor -> and unchecking Safe Updates.  It is advised to restart MySQL Workbench after changing this setting.

#### Listed below is a list of requirements for this deliverable
1. Each table should consist of 5 or more records.  Make sure to include the insert queries in your assignment2.sql file
2. Three different SELECT statements that query each table in your database.  
3. Demonstrate your ability to perform a JOIN statement
 

## Submission Guidelines

For this assignment, you will submit 2 items to the repository that has been assigned to you.  The two items that you will need to submit are listed below: 
1. The README.MD file that includes screenshots of the result grid window for each SQL query
   1. Include the image beneath each query.
   2. The **assignment2.sql** file.  The assignment2.sql file should be 
      uploaded to your repository

Once you have completed both items above, you will need to submit the link to your repository for assignment 2 prior to the due date and time listed.  Make sure you receive an email confirmation notifying you that the assignment has been submitted.

### Rubric
| Criteria           | Description                             | Points |
| -------------------| --------------------------------------- | ------ |
| `**PLO Component**: Organize data in ways to emphasize relationships` <br> Deliverable 1 - Introducing Problem Domain and Business Rules that identify Relationships    | Brief description of problem domain/database prompt.  What database are you creating and what purpose will it server (4pts) <br> Documentation of Business Rules that include: Entity description with possible attributes, Relationship amongst entities, anwsered assumptions that address the cardinality, and questions someone would have after reading the problem domain. (6pt)  |   10   |
| `**PLO Component**: Elicit Information from a database that allows data to be visualized` <br> Deliverable 2 - Creating MySQL Workbench ER diagram | All Entities identified in deliverable 1 are visually represented in Workbench ER diagram. * A minimum of 4 entities with at least 1 being an associative entity. (6pts) <br> Relationship strength is indicated by solid or dotted line (2pt) <br> Each column name indicates null vs not null (2pts)   |   10   |
| `**PLO Component**: Elicit Information from a database that allows data to be mined` <br> Deliverable 3 - Database Querying     |  Each table has 5 or more records (2pt)  <br> Three distinct queries for each table using the ```SELECT``` statement  (4pts) <br> Demonstration to perform a JOIN statement (2pts) <br> README.md file provides the SQL command and screenshot of output of each query.  (1pt)   |  10  |
|           |        |**Total Points:   30**   |



# My work 

### Deliverable 1: Problem domain

For this assignment, I decided to create a Cybersecurity Incident Management database. A security team receives alerts from different devices. Some alerts turn into incidents that need an investigation, while others can be reviewed and closed. My database keeps track of the devices, alerts, incidents, and the analyst responsible for each investigation.

The goal is to make it easier to review suspicious activity, identify who is working on an incident, and find related alerts. All sample records are fictional.

### Entities and attributes

The database has **five tables**. **INCIDENT_ALERT** is the associative entity that resolves the many-to-many relationship between incidents and alerts. PK means primary key, FK means foreign key, and AI means auto increment. Every field is NOT NULL unless its Nullable column says Yes.

#### **ANALYST**

Stores the security analysts who investigate incidents.

| Column | Type | Purpose / key | Nullable |
|---|---|---|---|
| `analyst_id` | INT | PK, AI | No |
| `first_name` | VARCHAR(50) | First name | No |
| `last_name` | VARCHAR(50) | Last name | No |
| `email` | VARCHAR(100) | Unique work email | No |
| `shift` | VARCHAR(20) | Day, Evening, or Night | No |

#### **DEVICE**

Stores the computers and servers monitored by the security team.

| Column | Type | Purpose / key | Nullable |
|---|---|---|---|
| `device_id` | INT | PK, AI | No |
| `hostname` | VARCHAR(100) | Unique device name | No |
| `ip_address` | VARCHAR(45) | Recorded IPv4 or IPv6 address | No |
| `operating_system` | VARCHAR(50) | Operating system if known | Yes |
| `device_status` | VARCHAR(20) | Active or Inactive | No |

#### **ALERT**

Stores suspicious activity detected on a device.

| Column | Type | Purpose / key | Nullable |
|---|---|---|---|
| `alert_id` | INT | PK, AI | No |
| `device_id` | INT | FK to DEVICE | No |
| `alert_type` | VARCHAR(100) | Type of suspicious activity | No |
| `severity` | VARCHAR(10) | Low, Medium, High, or Critical | No |
| `description` | VARCHAR(255) | Optional alert details | Yes |
| `detected_at` | DATETIME | Detection date and time | No |
| `alert_status` | VARCHAR(20) | New, Reviewed, or Closed | No |

#### **INCIDENT**

Stores investigations and their assigned analysts.

| Column | Type | Purpose / key | Nullable |
|---|---|---|---|
| `incident_id` | INT | PK, AI | No |
| `analyst_id` | INT | FK to ANALYST | No |
| `title` | VARCHAR(150) | Investigation title | No |
| `description` | VARCHAR(255) | Optional investigation details | Yes |
| `priority` | VARCHAR(10) | Low, Medium, High, or Critical | No |
| `incident_status` | VARCHAR(20) | Open, Investigating, Resolved, or Closed | No |
| `opened_at` | DATETIME | Date and time opened | No |
| `closed_at` | DATETIME | Date and time closed | Yes |

#### **INCIDENT_ALERT**

Connects incidents and alerts and records when each link was added.

| Column | Type | Purpose / key | Nullable |
|---|---|---|---|
| `incident_id` | INT | PK, FK to INCIDENT | No |
| `alert_id` | INT | PK, FK to ALERT | No |
| `linked_at` | DATETIME | Date and time linked | No |

### Business rules and bidirectional relationships

1. One **ANALYST** can <u>investigate</u> zero or many **INCIDENT** records. Each **INCIDENT** must <u>be assigned to</u> exactly one **ANALYST**.
2. One **DEVICE** can <u>generate</u> zero or many **ALERT** records. Each **ALERT** must <u>originate from</u> exactly one **DEVICE**.
3. One **INCIDENT** can <u>have</u> zero or many **INCIDENT_ALERT** records. Each **INCIDENT_ALERT** record must <u>belong to</u> exactly one **INCIDENT**.
4. One **ALERT** can <u>have</u> zero or many **INCIDENT_ALERT** records. Each **INCIDENT_ALERT** record must <u>reference</u> exactly one **ALERT**.
5. Through **INCIDENT_ALERT**, one **INCIDENT** can <u>contain</u> zero or many **ALERT** records, and one **ALERT** can <u>support</u> zero or many **INCIDENT** records.

### Assumptions and answered questions

| Question | Decision |
|---|---|
| Can an analyst exist without assigned incidents? | Yes. An analyst can be added before receiving an investigation. |
| Can multiple analysts be assigned to one incident? | No. This design records one responsible analyst per incident. |
| Can a device exist without an alert? | Yes. Monitoring a device does not require a detection. |
| Can an alert exist without a device? | No. Every alert identifies one monitored device. |
| Can an incident exist without linked alerts? | Yes. An incident can be reported manually. |
| Can an alert exist without an incident? | Yes. It may still be waiting for review. |
| Can an alert belong to multiple incidents? | Yes. The same detection can support separate investigations. |
| Can the same incident-alert pair be entered twice? | No. The composite primary key prevents duplicate links. |
| Can operating system or descriptions be unknown? | Yes. Those fields allow NULL. |
| Can closed_at be NULL? | Yes, while the incident is Open, Investigating, or Resolved. Closed incidents require a closing time. |
| Can an incident close before it opens? | No. A CHECK constraint prevents that. |
| Can an analyst or device with dependent records be deleted? | No. ON DELETE RESTRICT preserves those references. |
| What happens when an incident or alert is deleted? | Its dependent INCIDENT_ALERT rows cascade. The other parent records remain. |
| Does an IP address have to be unique? | No. Addresses can change or be reused. This is a recorded address, not IP history. |
| Can a resolved incident remain unclosed? | Yes. Resolved means the work is finished but administrative closure is pending. |

### Constraints

- Each table has a primary key. The four main entities use auto-increment integer IDs.
- Analyst email and device hostname must be unique.
- INCIDENT_ALERT has a composite primary key of (incident_id, alert_id). Both are required foreign keys.
- Required foreign keys prevent incidents without analysts and alerts without devices.
- CHECK constraints limit shift, device status, alert severity/status, and incident priority/status to the documented values.
- An incident has a non-NULL closing time exactly when its status is Closed. Its closing time cannot precede its opening time.
- All four foreign keys use ON UPDATE CASCADE.

### Deliverable 2: MySQL Workbench EER model

Open **Cybersecurity_Incident_Management.mwb** in MySQL Workbench. The model uses the same five tables and column names as assignment2.sql.

![MySQL Workbench EER diagram](data%20images/Screenshot%202026-11-30%20013223.png)


![MySQL Workbench entity-relationship diagram for a cybersecurity incident management database. It shows five labeled tables—ANALYST, DEVICE, ALERT, INCIDENT, and INCIDENT_ALERT—connected by relationship lines. INCIDENT_ALERT associates alerts with incidents; analysts are assigned to incidents, and devices generate alerts.](data%20images/Screenshot%202026-11-30%20013223.png)


| Parent → child | Cardinality | Relationship strength | ON DELETE |
|---|---|---|---|
| ANALYST → INCIDENT | One analyst to zero or many incidents; each incident has one analyst | Non-identifying, dashed | RESTRICT |
| DEVICE → ALERT | One device to zero or many alerts; each alert has one device | Non-identifying, dashed | RESTRICT |
| INCIDENT → INCIDENT_ALERT | One incident to zero or many links; each link has one incident | Identifying, solid | CASCADE |
| ALERT → INCIDENT_ALERT | One alert to zero or many links; each link has one alert | Identifying, solid | CASCADE |

INCIDENT_ALERT is existence-dependent on both parents. Its parent IDs form its primary key, so both connections are identifying. ANALYST → INCIDENT and DEVICE → ALERT are non-identifying because the child has its own primary key.

In the diagram, filled column diamonds indicate NOT NULL, hollow diamonds indicate nullable columns, and key symbols identify key columns. The column tables above explicitly document NULL settings. In Workbench, the table editor's NN checkbox shows which columns are required.

### Deliverable 3: Database creation, sample data, and queries

All setup commands and Q01-Q17 were executed successfully in MySQL Workbench against the local MySQL 8.0.46 server on port 3307. The screenshots below show the actual execution output and result grids. Setup screenshots show several successful commands together and are repeated beneath their corresponding SQL commands.

The complete executable script is [assignment2.sql](C:\Users\wiina\git\COMP251_assignment2\assignment2.sql). Run its setup once on MySQL 8.0.16 or newer. It creates a new schema named cybersecurity_incident_management. To repeat queries after setup, run Q01–Q17 only. The setup does not drop or overwrite an existing schema.

The sample data includes **5 analysts, 6 devices, 8 alerts, 6 incidents, and 10 links**. It includes an unassigned analyst, a device without alerts, an alert without an incident, and a manually opened incident without alerts. Alert 8 supports three incidents, demonstrating the many-to-many relationship.



##### S01: Create database

```sql
-- S01 - Create database
CREATE DATABASE cybersecurity_incident_management
    CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE cybersecurity_incident_management;
```

![S01 successful Workbench execution output](data%20images/setup_database_and_tables.png)



##### S02: Create ANALYST table

```sql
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
```

![S02 successful Workbench execution output](data%20images/setup_database_and_tables.png)


##### S03: Create DEVICE table

```sql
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
```

![S03 successful Workbench execution output](data%20images/setup_database_and_tables.png)


##### S04: Create ALERT table

```sql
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
```

![S04 successful Workbench execution output](data%20images/setup_database_and_tables.png)

##### S05: Create INCIDENT table

```sql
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
```

![S05 successful Workbench execution output](data%20images/setup_database_and_tables.png)

##### S06: Create INCIDENT_ALERT associative table

```sql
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
```

![S06 successful Workbench execution output](data%20images/setup_database_and_tables.png)

#### Insert statements

##### S07: Insert five analysts

```sql
-- S07 - Insert five analysts
INSERT INTO ANALYST (analyst_id, first_name, last_name, email, shift) VALUES
(1, 'Luis', 'Rivera', 'luis.rivera@example.com', 'Day'),
(2, 'Maya', 'Chen', 'maya.chen@example.com', 'Evening'),
(3, 'Jordan', 'Lee', 'jordan.lee@example.com', 'Night'),
(4, 'Sofia', 'Patel', 'sofia.patel@example.com', 'Day'),
(5, 'Marcus', 'Reed', 'marcus.reed@example.com', 'Evening');
```

![S07 successful Workbench execution output](data%20images/setup_tables_and_inserts.png)

##### S08: Insert six devices

```sql
-- S08 - Insert six devices
INSERT INTO DEVICE (device_id, hostname, ip_address, operating_system, device_status) VALUES
(1, 'SOC-LAP-01', '10.10.1.11', 'Windows 11', 'Active'),
(2, 'FIN-DESK-02', '10.10.1.12', 'Windows 11', 'Active'),
(3, 'WEB-SRV-01', '10.10.2.10', 'Ubuntu 24.04', 'Active'),
(4, 'HR-LAP-03', '10.10.1.13', 'Windows 11', 'Active'),
(5, 'FILE-SRV-01', '10.10.2.20', 'Windows Server 2022', 'Active'),
(6, 'SPARE-LAP-01', '10.10.1.99', NULL, 'Inactive');
```

![S08 successful Workbench execution output](data%20images/setup_tables_and_inserts.png)

##### S09: Insert eight alerts

```sql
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
```

![S09 successful Workbench execution output](data%20images/setup_tables_and_inserts.png)

##### S10: Insert six incidents

```sql
-- S10 - Insert six incidents
INSERT INTO INCIDENT (incident_id, analyst_id, title, description, priority, incident_status, opened_at, closed_at) VALUES
(1, 1, 'Compromised laptop', 'Investigate login and malware alerts.', 'Critical', 'Investigating', '2026-11-01 08:20:00', NULL),
(2, 2, 'Phishing investigation', 'Review attachment and user activity.', 'High', 'Closed', '2026-11-02 10:30:00', '2026-11-02 16:00:00'),
(3, 3, 'Web application attack', 'Review web requests and server logs.', 'Critical', 'Investigating', '2026-11-03 12:30:00', NULL),
(4, 1, 'Possible data exfiltration', 'Review file transfer and related execution.', 'High', 'Open', '2026-11-03 13:15:00', NULL),
(5, 4, 'Internal scanning activity', 'Scan identified as an approved assessment.', 'Medium', 'Resolved', '2026-11-04 09:15:00', NULL),
(6, 2, 'Manually reported activity', NULL, 'Low', 'Open', '2026-11-06 11:00:00', NULL);
```

![S10 successful Workbench execution output](data%20images/setup_tables_and_inserts.png)

##### S11: Insert ten incident-alert links

```sql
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
```

![S11 successful Workbench execution output](data%20images/setup_tables_and_inserts.png)

#### SELECT queries

Queries Q01–Q15 provide three different SELECT statements for each table. Q16 demonstrates a JOIN across all five tables. Q17 uses GROUP BY and HAVING. Q16 returns one row per incident-alert link, so incident titles repeat when multiple alerts are linked.

##### Q01: ANALYST: list all analysts

```sql
-- Q01 - ANALYST: list all analysts
SELECT * FROM ANALYST ORDER BY analyst_id;
```

**Verified result:** 5 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q01 actual MySQL Workbench result grid](data%20images/Q01.png)

##### Q02: ANALYST: find day-shift analysts

```sql
-- Q02 - ANALYST: find day-shift analysts
SELECT analyst_id, first_name, last_name, shift
FROM ANALYST
WHERE shift = 'Day'
ORDER BY last_name, first_name;
```

**Verified result:** 2 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q02 actual MySQL Workbench result grid](data%20images/Q02.png)

##### Q03: ANALYST: count analysts on each shift

```sql
-- Q03 - ANALYST: count analysts on each shift
SELECT shift, COUNT(*) AS analyst_count
FROM ANALYST
GROUP BY shift
ORDER BY analyst_count DESC, shift;
```

**Verified result:** 3 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q03 actual MySQL Workbench result grid](data%20images/Q03.png)

##### Q04: DEVICE: list all devices

```sql
-- Q04 - DEVICE: list all devices
SELECT * FROM DEVICE ORDER BY device_id;
```

**Verified result:** 6 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q04 actual MySQL Workbench result grid](data%20images/Q04.png)

##### Q05: DEVICE: find active Windows devices

```sql
-- Q05 - DEVICE: find active Windows devices
SELECT device_id, hostname, operating_system
FROM DEVICE
WHERE device_status = 'Active' AND operating_system LIKE 'Windows%'
ORDER BY hostname;
```

**Verified result:** 4 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q05 actual MySQL Workbench result grid](data%20images/Q05.png)

##### Q06: DEVICE: count devices by status

```sql
-- Q06 - DEVICE: count devices by status
SELECT device_status, COUNT(*) AS device_count
FROM DEVICE
GROUP BY device_status
ORDER BY device_status;
```

**Verified result:** 2 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q06 actual MySQL Workbench result grid](data%20images/Q06.png)

##### Q07: ALERT: list all alerts

```sql
-- Q07 - ALERT: list all alerts
SELECT * FROM ALERT ORDER BY alert_id;
```

**Verified result:** 8 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q07 actual MySQL Workbench result grid](data%20images/Q07.png)

##### Q08: ALERT: find high and critical alerts awaiting review

```sql
-- Q08 - ALERT: find high and critical alerts awaiting review
SELECT alert_id, device_id, alert_type, severity, alert_status
FROM ALERT
WHERE severity IN ('High', 'Critical') AND alert_status = 'New'
ORDER BY detected_at;
```

**Verified result:** 1 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q08 actual MySQL Workbench result grid](data%20images/Q08.png)

##### Q09: ALERT: count alerts by severity

```sql
-- Q09 - ALERT: count alerts by severity
SELECT severity, COUNT(*) AS alert_count
FROM ALERT
GROUP BY severity
ORDER BY alert_count DESC, severity;
```

**Verified result:** 4 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q09 actual MySQL Workbench result grid](data%20images/Q09.png)

##### Q10: INCIDENT: list all incidents

```sql
-- Q10 - INCIDENT: list all incidents
SELECT * FROM INCIDENT ORDER BY incident_id;
```

**Verified result:** 6 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q10 actual MySQL Workbench result grid](data%20images/Q10.png)

##### Q11: INCIDENT: find open and investigating incidents

```sql
-- Q11 - INCIDENT: find open and investigating incidents
SELECT incident_id, analyst_id, title, priority, incident_status
FROM INCIDENT
WHERE incident_status IN ('Open', 'Investigating')
ORDER BY opened_at;
```

**Verified result:** 4 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q11 actual MySQL Workbench result grid](data%20images/Q11.png)

##### Q12: INCIDENT: count incidents by status

```sql
-- Q12 - INCIDENT: count incidents by status
SELECT incident_status, COUNT(*) AS incident_count
FROM INCIDENT
GROUP BY incident_status
ORDER BY incident_count DESC, incident_status;
```

**Verified result:** 4 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q12 actual MySQL Workbench result grid](data%20images/Q12.png)

##### Q13: INCIDENT_ALERT: list all links

```sql
-- Q13 - INCIDENT_ALERT: list all links
SELECT * FROM INCIDENT_ALERT ORDER BY incident_id, alert_id;
```

**Verified result:** 10 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q13 actual MySQL Workbench result grid](data%20images/Q13.png)

##### Q14: INCIDENT_ALERT: find alerts linked to incident 4

```sql
-- Q14 - INCIDENT_ALERT: find alerts linked to incident 4
SELECT incident_id, alert_id, linked_at
FROM INCIDENT_ALERT
WHERE incident_id = 4
ORDER BY linked_at;
```

**Verified result:** 3 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q14 actual MySQL Workbench result grid](data%20images/Q14.png)

##### Q15: INCIDENT_ALERT: count linked incidents per alert

```sql
-- Q15 - INCIDENT_ALERT: count linked incidents per alert
SELECT alert_id, COUNT(*) AS linked_incident_count
FROM INCIDENT_ALERT
GROUP BY alert_id
ORDER BY linked_incident_count DESC, alert_id;
```

**Verified result:** 7 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q15 actual MySQL Workbench result grid](data%20images/Q15.png)

##### Q16: JOIN: show incident analysts and related alert devices

```sql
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
```

**Verified result:** 10 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q16 actual MySQL Workbench result grid](data%20images/Q16.png)

##### Q17: GROUP BY and HAVING: find incidents with two or more alerts

```sql
-- Q17 - GROUP BY and HAVING: find incidents with two or more alerts
SELECT i.incident_id, i.title, COUNT(ia.alert_id) AS alert_count
FROM INCIDENT AS i
JOIN INCIDENT_ALERT AS ia ON i.incident_id = ia.incident_id
GROUP BY i.incident_id, i.title
HAVING COUNT(ia.alert_id) >= 2
ORDER BY alert_count DESC, i.incident_id;
```

**Verified result:** 3 rows. See [Verified_Query_Results.md](Verified_Query_Results.md).

![Q17 actual MySQL Workbench result grid](data%20images/Q17.png)

### Submission files

- README.md, with SQL commands and their actual Workbench screenshots.
- assignment2.sql, containing database creation, table creation, inserts, and all queries.
- Cybersecurity_Incident_Management.mwb and data images/ER_Diagram.png for the Workbench model evidence.
- The complete data images folder so relative screenshot links render in the repository.

Submit the assigned repository URL through the course submission page and verify the submission confirmation.
