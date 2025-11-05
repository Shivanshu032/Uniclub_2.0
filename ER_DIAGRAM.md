# Entity Relationship Diagram

## Database Schema Overview

This document describes the database schema and relationships for the UniClub Management System.

## Entities

### 1. User
**Purpose**: Stores user account information and profile data

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| _id | ObjectId | Primary Key | Unique identifier |
| firstName | String | Required | User's first name |
| lastName | String | Required | User's last name |
| email | String | Required, Unique | User's email address |
| password | String | Required, Hashed | Encrypted password |
| role | String | Enum: admin, organizer, member | User role for access control |
| phone | String | Optional | Contact number |
| studentId | String | Optional | University student ID |
| department | String | Optional | Academic department |
| year | Number | Optional | Academic year (1-4) |
| clubs | [ObjectId] | References Club | List of joined clubs |
| profileImage | String | Optional | Profile picture URL |
| isActive | Boolean | Default: true | Account status |
| createdAt | Date | Auto | Account creation date |
| updatedAt | Date | Auto | Last update date |

**Indexes**:
- email (unique)
- role
- studentId

---

### 2. Club
**Purpose**: Stores club information and membership data

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| _id | ObjectId | Primary Key | Unique identifier |
| name | String | Required, Unique | Club name |
| description | String | Required | Club description |
| category | String | Enum: Technical, Sports, Cultural, Arts, Academic, Social, Other | Club category |
| logo | String | Optional | Club logo URL |
| organizers | [ObjectId] | References User | List of club organizers |
| members | [ObjectId] | References User | List of club members |
| isActive | Boolean | Default: true | Club status |
| foundedDate | Date | Optional | Club founding date |
| contactEmail | String | Optional | Club contact email |
| socialLinks | Object | Optional | Social media links (facebook, instagram, twitter, website) |
| createdAt | Date | Auto | Creation date |
| updatedAt | Date | Auto | Last update date |

**Indexes**:
- name (unique)
- category
- isActive

---

### 3. Event
**Purpose**: Stores event information and registrations

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| _id | ObjectId | Primary Key | Unique identifier |
| title | String | Required | Event title |
| description | String | Required | Event description |
| club | ObjectId | Required, References Club | Organizing club |
| organizer | ObjectId | Required, References User | Event organizer |
| eventDate | Date | Required | Event date |
| eventTime | String | Required | Event time (HH:MM) |
| location | String | Required | Event location |
| capacity | Number | Default: 0 | Maximum attendees (0 = unlimited) |
| registrationDeadline | Date | Optional | Last date to register |
| image | String | Optional | Event banner/poster URL |
| category | String | Enum: Workshop, Seminar, Competition, Social, Sports, Cultural, Other | Event category |
| status | String | Enum: upcoming, ongoing, completed, cancelled | Event status |
| registeredMembers | [ObjectId] | References User | List of registered users |
| isPublic | Boolean | Default: true | Public or private event |
| tags | [String] | Optional | Search tags |
| createdAt | Date | Auto | Creation date |
| updatedAt | Date | Auto | Last update date |

**Indexes**:
- club
- organizer
- eventDate
- status
- Text index on (title, description, tags)

---

### 4. Announcement
**Purpose**: Stores club announcements and notices

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| _id | ObjectId | Primary Key | Unique identifier |
| title | String | Required | Announcement title |
| content | String | Required | Announcement content |
| club | ObjectId | Required, References Club | Associated club |
| author | ObjectId | Required, References User | Announcement author |
| priority | String | Enum: low, medium, high, urgent | Priority level |
| type | String | Enum: general, event, meeting, important, reminder | Announcement type |
| targetAudience | String | Enum: all, members, organizers | Target audience |
| expiryDate | Date | Optional | Announcement expiry date |
| isActive | Boolean | Default: true | Active status |
| attachments | [String] | Optional | File attachment URLs |
| createdAt | Date | Auto | Creation date |
| updatedAt | Date | Auto | Last update date |

**Indexes**:
- club
- author
- priority
- isActive
- expiryDate

---

### 5. EventRegistration
**Purpose**: Tracks event registrations and attendance

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| _id | ObjectId | Primary Key | Unique identifier |
| event | ObjectId | Required, References Event | Associated event |
| user | ObjectId | Required, References User | Registered user |
| status | String | Enum: registered, attended, cancelled, waitlist | Registration status |
| registrationDate | Date | Default: now | Registration date |
| notes | String | Optional | Additional notes |
| createdAt | Date | Auto | Creation date |
| updatedAt | Date | Auto | Last update date |

**Indexes**:
- Compound unique index on (event, user)
- event
- user
- status

---

## Entity Relationships

### Relationship Diagram (Text Format)

```
┌──────────────────┐
│      User        │
│   (Collection)   │
│                  │
│  - _id (PK)      │
│  - firstName     │
│  - lastName      │
│  - email         │
│  - password      │
│  - role          │
│  - clubs[]       │◄────────────┐
└────────┬─────────┘             │
         │                       │
         │ 1:N (organizer)       │ N:M (members)
         │                       │
         ▼                       │
┌──────────────────┐             │
│      Club        │             │
│   (Collection)   │             │
│                  │             │
│  - _id (PK)      │             │
│  - name          │             │
│  - description   │             │
│  - organizers[]  │─────────────┘
│  - members[]     │─────────────┐
└────────┬─────────┘             │
         │                       │
         │ 1:N (club)            │ N:M (through EventRegistration)
         │                       │
         ▼                       │
┌──────────────────┐             │
│     Event        │             │
│   (Collection)   │             │
│                  │             │
│  - _id (PK)      │             │
│  - title         │             │
│  - club (FK)     │             │
│  - organizer(FK) │             │
│  - registered[]  │◄────────────┘
└────────┬─────────┘
         │
         │ 1:N (event)
         │
         ▼
┌──────────────────┐
│EventRegistration │
│   (Collection)   │
│                  │
│  - _id (PK)      │
│  - event (FK)    │
│  - user (FK)     │
│  - status        │
└──────────────────┘

         ┌──────────────────┐
         │  Announcement    │
         │   (Collection)   │
         │                  │
         │  - _id (PK)      │
         │  - club (FK)     │
         │  - author (FK)   │
         │  - title         │
         │  - content       │
         └──────────────────┘
```

### Detailed Relationships

#### 1. User ↔ Club (Many-to-Many)

**Relationship Type**: Many-to-Many
- A user can join multiple clubs
- A club can have multiple members

**Implementation**:
- `User.clubs[]` stores club IDs
- `Club.members[]` stores user IDs
- Both arrays must be kept in sync

**Operations**:
- Join Club: Add user to `Club.members[]` and club to `User.clubs[]`
- Leave Club: Remove from both arrays

---

#### 2. User ↔ Club (Organizers) (Many-to-Many)

**Relationship Type**: Many-to-Many
- A user can organize multiple clubs
- A club can have multiple organizers

**Implementation**:
- `Club.organizers[]` stores organizer user IDs
- Organizers have elevated permissions for their clubs

---

#### 3. Club ↔ Event (One-to-Many)

**Relationship Type**: One-to-Many
- A club can organize multiple events
- An event belongs to one club

**Implementation**:
- `Event.club` stores the club ObjectId
- Foreign key relationship with population

**Cascade Operations**:
- Deleting a club should handle associated events

---

#### 4. User ↔ Event (Organizer) (One-to-Many)

**Relationship Type**: One-to-Many
- A user can organize multiple events
- An event has one organizer

**Implementation**:
- `Event.organizer` stores the user ObjectId

---

#### 5. User ↔ Event (Registration) (Many-to-Many)

**Relationship Type**: Many-to-Many (through EventRegistration)
- A user can register for multiple events
- An event can have multiple registered users

**Implementation**:
- Join table: `EventRegistration`
- `Event.registeredMembers[]` stores user IDs (denormalized for quick access)
- `EventRegistration` documents track detailed registration info

**Operations**:
- Register: Create EventRegistration + add to Event.registeredMembers[]
- Cancel: Delete EventRegistration + remove from Event.registeredMembers[]

---

#### 6. Club ↔ Announcement (One-to-Many)

**Relationship Type**: One-to-Many
- A club can have multiple announcements
- An announcement belongs to one club

**Implementation**:
- `Announcement.club` stores the club ObjectId

---

#### 7. User ↔ Announcement (Author) (One-to-Many)

**Relationship Type**: One-to-Many
- A user can author multiple announcements
- An announcement has one author

**Implementation**:
- `Announcement.author` stores the user ObjectId

---

## Cardinality Summary

| Relationship | Type | Cardinality |
|--------------|------|-------------|
| User - Club (member) | Many-to-Many | N:M |
| User - Club (organizer) | Many-to-Many | N:M |
| Club - Event | One-to-Many | 1:N |
| User - Event (organizer) | One-to-Many | 1:N |
| User - Event (registration) | Many-to-Many | N:M |
| User - EventRegistration | One-to-Many | 1:N |
| Event - EventRegistration | One-to-Many | 1:N |
| Club - Announcement | One-to-Many | 1:N |
| User - Announcement (author) | One-to-Many | 1:N |

---

## Query Patterns

### Common Queries

1. **Get all events for a club**:
```javascript
Event.find({ club: clubId }).populate('organizer', 'firstName lastName')
```

2. **Get user's registered events**:
```javascript
EventRegistration.find({ user: userId })
  .populate({ path: 'event', populate: { path: 'club' } })
```

3. **Get club members with pagination**:
```javascript
User.find({ _id: { $in: club.members } })
  .limit(limit).skip(offset)
```

4. **Get announcements for user's clubs**:
```javascript
Announcement.find({ club: { $in: user.clubs }, isActive: true })
  .sort({ priority: -1, createdAt: -1 })
```

5. **Search events**:
```javascript
Event.find({ $text: { $search: searchTerm } })
  .populate('club', 'name logo')
```

---

## Data Integrity Rules

1. **Cascading Deletes**:
   - Delete Club → Delete associated Events, Announcements
   - Delete Event → Delete associated EventRegistrations
   - Delete User → Remove from all clubs' member lists

2. **Referential Integrity**:
   - Event must reference valid Club and User
   - Announcement must reference valid Club and User
   - EventRegistration must reference valid Event and User

3. **Business Rules**:
   - User cannot register for same event twice (unique index)
   - Event capacity cannot be exceeded
   - Registration must be before deadline
   - Only active clubs can create events

---

## Denormalization Strategy

**Denormalized Fields**:
- `Event.registeredMembers[]` - Duplicates EventRegistration data for quick access
- Reduces need for joins in listing queries

**Trade-offs**:
- ✅ Faster read operations
- ✅ Simpler queries
- ❌ Must maintain consistency manually
- ❌ Increased storage

---

## Schema Evolution

### Version 1.0 (Current)
- Basic entities: User, Club, Event, Announcement, EventRegistration

### Planned Enhancements
- **Attendance** collection for event check-ins
- **ClubRole** collection for custom club roles
- **EventFeedback** collection for post-event surveys
- **Notification** collection for in-app notifications
- **Media** collection for file uploads

---

This ER diagram provides the foundation for the Club Management System's data structure and relationships.
