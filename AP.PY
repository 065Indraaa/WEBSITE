def run_from_file(target_b58, filename, workers):
    target_pub_bytes = base58.b58decode(target_b58)
    # read lines and chunk them
    with open(filename, 'r') as f:
        lines = list(enumerate(f.readlines(), start=1))
    # chunk size
    chunk_size = max(1, len(lines)//(workers*10))
    chunks = [lines[i:i+chunk_size] for i in range(0, len(lines), chunk_size)]
    tasks = [ (chunk, target_pub_bytes) for chunk in chunks ]
    with Pool(workers) as p:
        for result in p.imap_unordered(worker_file_lines, tasks):
            found, idx, seed_hex = result
            if found:
                return ("FOUND", idx, seed_hex)
    return ("NOTFOUND", None, None)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--target", required=True, help="Target public key (Base58) to match")
    parser.add_argument("--mode", choices=["passphrase-counter","pbkdf2-counter","from-file"], required=True)
    parser.add_argument("--passphrase", help="Passphrase (for passphrase-counter or pbkdf2-counter)")
    parser.add_argument("--salt_hex", default="", help="Salt hex for pbkdf2-counter")
    parser.add_argument("--iterations", type=int, default=100000, help="PBKDF2 iterations (pbkdf2-counter)")
    parser.add_argument("--start", type=int, default=0, help="Start counter (inclusive)")
    parser.add_argument("--end", type=int, default=1000, help="End counter (exclusive)")
    parser.add_argument("--workers", type=int, default=1, help="Number of parallel workers (processes)")
    parser.add_argument("--file", help="Filename for from-file mode (one hex seed per line)")
    args = parser.parse_args()

    if args.mode in ("passphrase-counter","pbkdf2-counter") and not args.passphrase:
        print("Mode requires --passphrase")
        sys.exit(1)
    if args.mode == "from-file" and not args.file:
        print("from-file requires --file")
        sys.exit(1)

    print("Starting deterministic check. Mode:", args.mode)
    print("Target:", args.target)
    print("Range:", args.start, "to", args.end, "workers:", args.workers)

    start_time = time.time()
    if args.mode == "passphrase-counter":
        status, idx, seed_hex = run_passphrase_counter(args.target, args.passphrase, args.start, args.end, args.workers, args.salt_hex, None)
    elif args.mode == "pbkdf2-counter":
        status, idx, seed_hex = run_pbkdf2_counter(args.target, args.passphrase, args.salt_hex, args.iterations, args.start, args.end, args.workers)
    else:
        status, idx, seed_hex = run_from_file(args.target, args.file, args.workers)

    elapsed = time.time() - start_time
    print("Status:", status)
    if status == "FOUND":
        print("Match at counter/index:", idx)
        print("Seed (hex):", seed_hex)
        sk = SigningKey(bytes.fromhex(seed_hex))
        pub = sk.verify_key.encode()
        print("Derived public (base58):", base58.b58encode(pub).decode())
    print("Elapsed seconds:", elapsed)

if name == "main":
    main()