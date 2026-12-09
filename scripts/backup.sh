#!/bin/bash
pg_dump -U postgres hms > backup_$(date +%F).sql
