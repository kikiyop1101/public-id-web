-- 문의·견적 신청에 붙이는 현장 사진 저장소(비공개). 배포 전에 Supabase SQL 편집기에서 한 번 실행한다. 다시 실행해도 된다.
-- 표에는 칸을 더하지 않는다. 읽기·쓰기는 서버(service_role)만 하므로 접근 정책(policy)도 만들지 않는다.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('lead-photos', 'lead-photos', false, 2097152, array['image/jpeg'])
on conflict (id) do update
  set public = false, file_size_limit = 2097152, allowed_mime_types = array['image/jpeg'];

-- 확인 1: public = false, 2097152, {image/jpeg} 한 줄이 나와야 한다.
select id, public, file_size_limit, allowed_mime_types from storage.buckets where id = 'lead-photos';
-- 확인 2: 모든 버킷을 열어 두는 정책이 없어야 한다(조건에 bucket_id 가 없는 줄이 있으면 멈추고 본다).
select policyname, roles, cmd, qual, with_check from pg_policies where schemaname = 'storage' and tablename = 'objects';
