-- Bukti deposit (foto/screenshot dashboard akun broker) untuk pengajuan VIP via IB.
-- Disimpan sebagai kunci file di bucket R2 privat ("r2private:vip-proofs/..."), hanya bisa dibuka admin.
-- Jalankan sekali di Supabase → SQL Editor. Aman dijalankan ulang.
alter table public.vip_ib_requests add column if not exists deposit_proof_url text;
