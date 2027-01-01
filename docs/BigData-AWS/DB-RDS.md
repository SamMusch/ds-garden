---
DateAdded: 2026-01-14 20:16:22
DateCreated: 2026-01-14 20:16:22
DateModified: 2026-04-04 13:16:24
Topology: null
ai_abstract: null
kMDItemFSFinderFlags: '0'
published: true
reading_time: 0.3
source_file: DB-RDS.md
tags: null
word_count: 53
---

**Amazon RDS for PostgreSQL**

AWS Console ⟶ Amazon RDS ⟶ Create database ⟶ Engine: PostgreSQL

*RDS for PostgreSQL* vs *Aurora PostgreSQL*

<div class="hb-row" markdown="block">
  <div class="hb-col" markdown="block">
***RDS***

- Simplest setup + lowest baseline cost

- One primary + (optional) Multi-AZ standby/readable standbys 

- EBS-backed storage with autoscaling.
  </div>
  <div class="hb-col" markdown="block">
***Aurora***

- Serverless scaling (Aurora Serverless) / variable workloads. 

- High read scaling

- Aurora’s architecture/perf features
  </div>
</div>