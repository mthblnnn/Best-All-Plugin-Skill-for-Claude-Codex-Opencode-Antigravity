import { __esmMin } from "./rolldown-runtime-CR2hJxCW.js";
import { HOST_PLATFORM, ParseFailureError, ProviderAdapterError, ProviderCleanupError, analysisErrorUserMessage, artifactIntegrityPairOf, asRecord, childFailureDiagnostics, composedCallerGuidance, decodeLimit, init_HostPlatform, init_analysisErrorPresentation, init_analysisErrorProjection, init_artifactIntegrity, init_isRecord, init_jsonValue, init_parseFailure, init_providerAdapterError, init_providerCleanupError, init_sha256Hex, ownedJsonValueSchema, sha256Hex } from "./cliOutput-BndVLmI3.js";
import { err, init_result, ok } from "./cliBuiltinArguments-DoI8VPD0.js";
import { init_safeJson, init_strictUtf8, isStrictUtf8, safeParseJson } from "./budget-Bg4JEgzH.js";
import { posix, win32 } from "node:path";
import { createHash } from "node:crypto";
import { compareNumber, isInteger, isSafeNumber } from "lossless-json";

// dist/filesystem/callerPath.js
var isQualifiedCallerPath, hasParentTraversal, appendCallerPath, absoluteCallerPath, absoluteCallerSelection;
function init_callerPath() {
	return (init_callerPath = __esmMin((() => {
		init_HostPlatform();
		isQualifiedCallerPath = (path, platform = HOST_PLATFORM.platform) => platform === "win32" ? win32.isAbsolute(path) && win32.parse(path).root.length > 1 : posix.isAbsolute(path);
		hasParentTraversal = (path) => path.split("/").includes("..");
		appendCallerPath = (parent, child, platform = HOST_PLATFORM.platform) => platform === "win32" ? win32.join(parent, child) : parent === "" ? child : `${parent.endsWith("/") ? parent : `${parent}/`}${child}`;
		absoluteCallerPath = (path, { cwd, platform = HOST_PLATFORM.platform } = {}) => {
			if (platform === "win32") return win32.resolve(cwd ?? process.cwd(), path);
			if (!posix.isAbsolute(path)) {
				const selectedCwd = cwd ?? process.cwd();
				if (cwd === undefined && !posix.isAbsolute(selectedCwd)) throw new TypeError(`Cannot resolve ${path} with POSIX semantics from the non-POSIX working directory ${selectedCwd}`);
				const base = posix.isAbsolute(selectedCwd) ? selectedCwd : absoluteCallerPath(selectedCwd, { platform });
				return absoluteCallerPath(`${base}/${path}`, { platform });
			}
			const segments = path.split("/").filter((segment) => segment !== "" && segment !== ".");
			const directory = /\/\.?$/u.test(path) && segments.length > 0;
			return `/${segments.join("/")}${directory ? "/" : ""}`;
		};
		absoluteCallerSelection = (path, platform = HOST_PLATFORM.platform) => {
			if (path === "" || isQualifiedCallerPath(path, platform)) return path;
			try {
				const resolved = absoluteCallerPath(path, { platform });
				return isQualifiedCallerPath(resolved, platform) ? resolved : path;
			} catch {
				return path;
			}
		};
	})))();
}

// dist/domain/appendToMapList.js
var appendToMapList, groupByNonNullKey;
function init_appendToMapList() {
	return (init_appendToMapList = __esmMin((() => {
		appendToMapList = (map, key, value) => {
			const values = map.get(key);
			if (values === undefined) map.set(key, [value]);
			else values.push(value);
		};
		groupByNonNullKey = (items, keyFor) => {
			const groups = new Map();
			for (const item of items) {
				const key = keyFor(item);
				if (key !== null) appendToMapList(groups, key, item);
			}
			return groups;
		};
	})))();
}

// dist/domain/jsonDuplicateMember.js
function parseJsonWithDuplicatePolicy(text, policy, read) {
	const reviver = typeof read === "function" ? read : undefined;
	const observation = typeof read === "object" ? read : undefined;
	let value;
	try {
		value = JSON.parse(text, reviver);
	} catch (cause) {
		return {
			ok: false,
			cause
		};
	}
	if (policy === "last-wins") return {
		ok: true,
		value
	};
	const members = observeJsonMembers(text, observation === undefined ? undefined : {
		...observation,
		root: value
	});
	if (members.duplicate !== undefined) return {
		ok: false,
		duplicate: members.duplicate
	};
	return members.firstObjectMember === undefined ? {
		ok: true,
		value
	} : {
		ok: true,
		value,
		firstObjectMember: members.firstObjectMember
	};
}
var QUOTE, BACKSLASH, parseJsonStringLiteral, parseLastWinsJson, decimalMemberPrefix, mayHaveDecimalMember, decimalMemberValue, JsonNumberSourceCursor, findDuplicateJsonMember, observeJsonMembers;
function init_jsonDuplicateMember() {
	return (init_jsonDuplicateMember = __esmMin((() => {
		init_isRecord();
		QUOTE = 34;
		BACKSLASH = 92;
		parseJsonStringLiteral = (raw) => JSON.parse(raw);
		parseLastWinsJson = (text, reviver) => JSON.parse(text, reviver);
		decimalMemberPrefix = String.raw`:[\t\r\n ]*-?\d+[.Ee]`;
		mayHaveDecimalMember = new RegExp(decimalMemberPrefix, "u");
		decimalMemberValue = /[\t\r\n ]*:[\t\r\n ]*(-?\d+(?:\.\d+(?:[Ee][+-]?\d+)?|[Ee][+-]?\d+))/y;
		JsonNumberSourceCursor = class {
			observation;
			#objects = [];
			#next;
			constructor(observation) {
				this.observation = observation;
				this.#next = asRecord(observation.root);
			}
			enter(object) {
				this.#objects.push(object ? this.#next : undefined);
				this.#next = undefined;
			}
			leave() {
				this.#objects.pop();
			}
			member(name, source, end) {
				const owner = this.#objects.at(-1);
				if (owner === undefined) return;
				const value = owner[name];
				this.#next = asRecord(value);
				if (name !== this.observation.name || typeof value !== "number") return;
				decimalMemberValue.lastIndex = end;
				const raw = decimalMemberValue.exec(source)?.[1];
				if (raw !== undefined) this.observation.read(owner, value, raw);
			}
		};
		findDuplicateJsonMember = (text) => observeJsonMembers(text).duplicate;
		observeJsonMembers = (text, observation) => {
			const cursor = observation !== undefined && mayHaveDecimalMember.test(text) ? new JsonNumberSourceCursor(observation) : undefined;
			const open = [];
			let expectName = false;
			let firstObjectMember;
			for (let index = 0; index < text.length; index++) {
				const code = text.charCodeAt(index);
				if (code === QUOTE) {
					const start = index;
					const shortEnd = start + 32;
					for (index++; index < shortEnd && text.charCodeAt(index) !== QUOTE; index++) if (text.charCodeAt(index) === BACKSLASH) index++;
					if (index >= shortEnd) {
						let quote = text.indexOf("\"", index);
						while (quote >= 0) {
							let escapeStart = quote;
							while (escapeStart > index && text.charCodeAt(escapeStart - 1) === BACKSLASH) escapeStart--;
							if ((quote - escapeStart) % 2 === 0) break;
							index = quote + 1;
							quote = text.indexOf("\"", index);
						}
						index = quote < 0 ? text.length : quote;
					}
					if (!expectName) continue;
					expectName = false;
					const names = open.at(-1);
					if (names === null || names === undefined) continue;
					const raw = text.slice(start, index + 1);
					const name = raw.includes("\\") ? JSON.parse(raw) : raw.slice(1, -1);
					if (open.length === 1) firstObjectMember ??= name;
					if (names.has(name)) return {
						firstObjectMember,
						duplicate: {
							name,
							offset: start
						}
					};
					names.add(name);
					cursor?.member(name, text, index + 1);
					continue;
				}
				switch (text[index]) {
					case "{":
						cursor?.enter(true);
						open.push(new Set());
						expectName = true;
						break;
					case "[":
						cursor?.enter(false);
						open.push(null);
						break;
					case "}":
					case "]":
						cursor?.leave();
						open.pop();
						expectName = false;
						break;
					case ",":
						expectName = open.at(-1) instanceof Set;
						break;
					default: break;
				}
			}
			return {
				firstObjectMember,
				duplicate: undefined
			};
		};
	})))();
}

// dist/domain/exactJsonNumber.js
var recordedJsonNumber, isExactJsonNumber, parseExactJson;
function init_exactJsonNumber() {
	return (init_exactJsonNumber = __esmMin((() => {
		init_jsonValue();
		init_safeJson();
		recordedJsonNumber = (source) => {
			const value = Number(source);
			if (isSafeNumber(source)) return value;
			return Number.isFinite(value) && Number.isInteger(value) && !isInteger(source) && compareNumber(source, String(value)) === 0 ? value : null;
		};
		isExactJsonNumber = (value, source) => {
			if (source === undefined || Object.is(value, -0) || recordedJsonNumber(source) === null) return false;
			const serialized = String(value);
			return source === serialized || recordedJsonNumber(serialized) !== null;
		};
		parseExactJson = (text) => {
			const parsed = safeParseJson(text, (_key, value, context) => {
				if (typeof value === "number" && !isExactJsonNumber(value, context?.source)) throw new RangeError("JSON numeric conversion would lose recorded data");
				return value;
			});
			if (!parsed.ok) return undefined;
			const value = ownedJsonValueSchema.safeParse(parsed.value);
			return value.success ? value.data : undefined;
		};
	})))();
}

// dist/domain/excerpt.js
var excerptText, ellipsisExcerpt, formattedEllipsisExcerpt, quotedExcerpt, excerptEnd;
function init_excerpt() {
	return (init_excerpt = __esmMin((() => {
		excerptText = (text) => text;
		ellipsisExcerpt = (text, maximum) => formattedEllipsisExcerpt(text, maximum);
		formattedEllipsisExcerpt = (text, maximum, format = (prefix) => prefix) => text.length <= maximum ? excerptText(format(text)) : excerptText(`${format(text.slice(0, excerptEnd(text, maximum)))}…`);
		quotedExcerpt = (text, maximum) => text.length <= maximum ? excerptText(JSON.stringify(text)) : excerptText(`${JSON.stringify(text.slice(0, excerptEnd(text, maximum)))}… (${String(text.length)} UTF-16 code units)`);
		excerptEnd = (text, maximum) => maximum > 0 && /[\uD800-\uDBFF]/u.test(text.charAt(maximum - 1)) ? maximum - 1 : Math.max(0, maximum);
	})))();
}

// dist/domain/virtualFileMapping.js
var lastAtOrBelow, resolveMappedFileOffset, spansOverlap;
function init_virtualFileMapping() {
	return (init_virtualFileMapping = __esmMin((() => {
		init_result();
		lastAtOrBelow = (sorted, value) => {
			let low = 0;
			let high = sorted.length;
			while (low < high) {
				const middle = Math.floor((low + high) / 2);
				if (sorted[middle] <= value) low = middle + 1;
				else high = middle;
			}
			return low - 1;
		};
		resolveMappedFileOffset = (mappings, address, size, zeroFills = []) => {
			if (!Number.isSafeInteger(size) || size < 0) return err({
				reason: "invalid-size",
				message: "Virtual span size is invalid"
			});
			const spanBytes = BigInt(size);
			const end = address + spanBytes;
			const overlapsZeroFill = () => zeroFills.some(({ address: start, size: bytes }) => spansOverlap(address, spanBytes, start, bytes));
			const unmapped = () => err({
				reason: "unmapped",
				message: "Virtual address or string range is not file mapped",
				overlapsZeroFill: overlapsZeroFill()
			});
			let found;
			const covered = [];
			let whollyCovered = size === 0;
			for (const mapping of mappings) {
				const mappingEnd = mapping.address + BigInt(mapping.size);
				const start = address > mapping.address ? address : mapping.address;
				const overlapEnd = end < mappingEnd ? end : mappingEnd;
				if (size === 0 ? address < mapping.address || address > mappingEnd : start >= overlapEnd) continue;
				const origin = mapping.offset + Number(address - mapping.address);
				if (found !== undefined && found !== origin) return err({
					reason: "ambiguous",
					message: "Virtual span has ambiguous or noncontiguous file mappings"
				});
				found = origin;
				if (start === address && overlapEnd === end) whollyCovered = true;
				else if (!whollyCovered) covered.push({
					start,
					end: overlapEnd
				});
			}
			if (found === undefined) return unmapped();
			if (!whollyCovered) {
				covered.sort((left, right) => left.start < right.start ? -1 : left.start > right.start ? 1 : 0);
				let cursor = address;
				for (const span of covered) {
					if (span.start > cursor) return unmapped();
					if (span.end > cursor) cursor = span.end;
				}
				if (cursor < end) return unmapped();
			}
			if (overlapsZeroFill()) return err({
				reason: "ambiguous",
				message: "Virtual address has ambiguous file and zero-fill mappings"
			});
			return ok(found);
		};
		spansOverlap = (address, size, otherAddress, otherSize) => size > 0n && otherSize > 0n && address < otherAddress + otherSize && otherAddress < address + size;
	})))();
}

// dist/domain/binaryContainer.js
/** Reject a malformed native structure without more specific source facts. */
function rejectMalformedBinary(message) {
	throw new BinaryFormatFailure("malformed", message);
}
var matchesMagic, hasElfMagic, hasXarMagic, BinaryFormatFailure, exactBinaryNumber, BinaryMappingFailure, BinaryResourceFailure, DEFAULT_NATIVE_STRUCTURE_BYTES, NATIVE_STRUCTURE_LIMIT, nativeStructureFailure, isNativeStructureFailure, binaryResourceCeiling, binaryResourceAllowance, STRING_READ_LIMIT, binaryStringReadLimit, isBinaryStringReadLimit, isBinaryFormatOrStringLimitFailure, binaryReadFailureMessage, imageSectionHoldsInstructions, imageFileMappings, readUint16At, readInt32At, readUint32At, readUint64At, readInt64At, bufferView, BinaryReader, createBinaryReaderCache, requireBinaryTableBudget, declaredFileRange, mappedFileOffset, prefixReach, createFileMappingIndex, readMappedString, readMappedStringFromReader, isZeroFilledSpan;
function init_binaryContainer() {
	return (init_binaryContainer = __esmMin((() => {
		init_virtualFileMapping();
		init_parseFailure();
		matchesMagic = (prefix, magic) => prefix.length >= magic.length && magic.every((byte, index) => prefix[index] === byte);
		hasElfMagic = (bytes) => bytes.length >= 4 && bytes[0] === 127 && bytes[1] === 69 && bytes[2] === 76 && bytes[3] === 70;
		hasXarMagic = (bytes) => bytes.length >= 4 && bytes[0] === 120 && bytes[1] === 97 && bytes[2] === 114 && bytes[3] === 33;
		BinaryFormatFailure = class extends ParseFailureError {
			constructor(kind, message, facts = {}) {
				const { undecodedContent = false, format = "native-binary", extent, ...at } = facts;
				super(kind === "unsupported" ? {
					kind,
					format,
					detail: message,
					undecodedContent,
					...at
				} : kind === "truncated" && extent !== undefined ? {
					kind,
					format,
					detail: message,
					...at,
					extent
				} : {
					kind,
					format,
					detail: message,
					...at
				});
				this.name = "BinaryFormatFailure";
			}
			/** The image holds the metadata, in a form this reader cannot decode. */
			get undecodedContent() {
				return this.failure.kind === "unsupported" && this.failure.undecodedContent;
			}
		};
		exactBinaryNumber = (value, label) => {
			if (value < 0n || value > BigInt(Number.MAX_SAFE_INTEGER)) rejectMalformedBinary(`${label} exceeds exact host precision`);
			return Number(value);
		};
		BinaryMappingFailure = class extends BinaryFormatFailure {
			reason;
			constructor(reason, message) {
				super("malformed", message);
				this.reason = reason;
			}
		};
		BinaryResourceFailure = class extends ParseFailureError {
			boundary;
			maximum_bytes;
			unit;
			/**
			* @param maximum_bytes The exceeded maximum, in `unit`. Despite its name,
			*   some producers count entries or values; `unit` says which, and is
			*   undefined when the producer has not named it.
			*/
			constructor(boundary, maximum_bytes, message, allowance = boundary, unit, required) {
				super({
					kind: "limit",
					format: "native-binary",
					detail: message,
					limit: {
						name: allowance,
						maximum: maximum_bytes,
						...required === undefined ? {} : { required }
					}
				});
				this.boundary = boundary;
				this.maximum_bytes = maximum_bytes;
				this.unit = unit;
				this.name = "BinaryResourceFailure";
			}
		};
		DEFAULT_NATIVE_STRUCTURE_BYTES = 16 * 1024 * 1024;
		NATIVE_STRUCTURE_LIMIT = "max_structure_bytes";
		nativeStructureFailure = (what, requiredBytes, maximumBytes) => new BinaryResourceFailure("structure", maximumBytes, `${what} requires ${String(requiredBytes)} bytes, above max_structure_bytes (${String(maximumBytes)})`, NATIVE_STRUCTURE_LIMIT, "bytes", requiredBytes);
		isNativeStructureFailure = (cause) => cause instanceof BinaryResourceFailure && cause.failure.limit.name === "max_structure_bytes";
		binaryResourceCeiling = (failure) => ({
			limit: failure.maximum_bytes,
			...failure.unit === undefined ? {} : { unit: failure.unit }
		});
		binaryResourceAllowance = (failure, allowances) => allowances.find((allowance) => allowance === failure.failure.limit.name) ?? null;
		STRING_READ_LIMIT = "string-read-bytes";
		binaryStringReadLimit = (maximumBytes) => decodeLimit("native-binary", `String termination was not established within its ${String(maximumBytes)}-byte read allowance`, {
			name: STRING_READ_LIMIT,
			maximum: maximumBytes
		});
		isBinaryStringReadLimit = (cause) => cause instanceof ParseFailureError && cause.failure.kind === "limit" && cause.failure.limit.name === STRING_READ_LIMIT;
		isBinaryFormatOrStringLimitFailure = (cause) => cause instanceof BinaryFormatFailure || isBinaryStringReadLimit(cause);
		binaryReadFailureMessage = (cause) => {
			if (isBinaryFormatOrStringLimitFailure(cause)) return cause.message;
			throw cause;
		};
		imageSectionHoldsInstructions = (section) => {
			switch (section.format) {
				case "elf": return (section.flags & 4n) !== 0n;
				case "pe": return (section.characteristics & 536870944) !== 0;
				case "macho": return (section.flags & 0x80000400) !== 0;
			}
		};
		imageFileMappings = (container) => container.pe_header_mapping === undefined ? container.mappings : [container.pe_header_mapping, ...container.mappings];
		readUint16At = (bytes, offset, little) => little ? bytes[offset] | bytes[offset + 1] << 8 : bytes[offset] << 8 | bytes[offset + 1];
		readInt32At = (bytes, offset, little) => little ? bytes[offset] | bytes[offset + 1] << 8 | bytes[offset + 2] << 16 | bytes[offset + 3] << 24 : bytes[offset] << 24 | bytes[offset + 1] << 16 | bytes[offset + 2] << 8 | bytes[offset + 3];
		readUint32At = (bytes, offset, little) => readInt32At(bytes, offset, little) >>> 0;
		readUint64At = (bytes, offset, little) => {
			const lo = readUint32At(bytes, little ? offset : offset + 4, little);
			const hi = readUint32At(bytes, little ? offset + 4 : offset, little);
			return BigInt(hi) << 32n | BigInt(lo);
		};
		readInt64At = (bytes, offset, little) => BigInt.asIntN(64, readUint64At(bytes, offset, little));
		bufferView = (bytes) => Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
		BinaryReader = class BinaryReader {
			bytes;
			little;
			format;
			/** Wrap exactly this byte span without copying. */
			static fromView(bytes, little, format) {
				return new BinaryReader(Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength), little, format);
			}
			constructor(bytes, little, format) {
				this.bytes = bytes;
				this.little = little;
				this.format = format;
			}
			#checkRange(offset, size, label) {
				if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(size) || offset < 0 || size < 0 || offset > this.bytes.length) throw new BinaryFormatFailure("malformed", `${label} range is truncated or outside the file`, {
					format: this.format,
					field: label,
					...Number.isSafeInteger(offset) ? { offset } : {}
				});
				if (size > this.bytes.length - offset) throw new BinaryFormatFailure("truncated", `${label} range is truncated or outside the file`, {
					format: this.format,
					offset,
					field: label
				});
			}
			range(offset, size, label) {
				this.#checkRange(offset, size, label);
				return this.bytes.subarray(offset, offset + size);
			}
			u8(offset) {
				this.#checkRange(offset, 1, "8-bit field");
				return this.bytes.readUInt8(offset);
			}
			i8(offset) {
				this.#checkRange(offset, 1, "8-bit field");
				return this.bytes.readInt8(offset);
			}
			u16(offset) {
				this.#checkRange(offset, 2, "16-bit field");
				return this.little ? this.bytes.readUInt16LE(offset) : this.bytes.readUInt16BE(offset);
			}
			i16(offset) {
				this.#checkRange(offset, 2, "16-bit field");
				return this.little ? this.bytes.readInt16LE(offset) : this.bytes.readInt16BE(offset);
			}
			u32(offset) {
				this.#checkRange(offset, 4, "32-bit field");
				return this.little ? this.bytes.readUInt32LE(offset) : this.bytes.readUInt32BE(offset);
			}
			i32(offset) {
				this.#checkRange(offset, 4, "32-bit field");
				return this.little ? this.bytes.readInt32LE(offset) : this.bytes.readInt32BE(offset);
			}
			i64(offset) {
				this.#checkRange(offset, 8, "64-bit field");
				return this.little ? this.bytes.readBigInt64LE(offset) : this.bytes.readBigInt64BE(offset);
			}
			f32(offset) {
				this.#checkRange(offset, 4, "32-bit field");
				return this.little ? this.bytes.readFloatLE(offset) : this.bytes.readFloatBE(offset);
			}
			f64(offset) {
				this.#checkRange(offset, 8, "64-bit field");
				return this.little ? this.bytes.readDoubleLE(offset) : this.bytes.readDoubleBE(offset);
			}
			word(offset, bits) {
				if (bits === 32) return BigInt(this.u32(offset));
				this.#checkRange(offset, 8, "64-bit field");
				return this.little ? this.bytes.readBigUInt64LE(offset) : this.bytes.readBigUInt64BE(offset);
			}
			fileRange(offset, size, label) {
				const length = BigInt(this.bytes.length);
				if (offset < 0n || offset > length) throw new BinaryFormatFailure("malformed", `${label} range is outside the file`, {
					format: this.format,
					field: label,
					...offset >= BigInt(Number.MIN_SAFE_INTEGER) && offset <= BigInt(Number.MAX_SAFE_INTEGER) ? { offset: Number(offset) } : {}
				});
				if (size > length - offset) throw new BinaryFormatFailure("truncated", `${label} range is outside the file`, {
					format: this.format,
					offset: Number(offset),
					field: label
				});
				const result = {
					address: 0n,
					offset: Number(offset),
					size: Number(size)
				};
				this.range(result.offset, result.size, label);
				return result;
			}
			table(offset, count, width, label, structureBytes = DEFAULT_NATIVE_STRUCTURE_BYTES) {
				const size = BigInt(count) * BigInt(width);
				const range = this.fileRange(offset, size, label);
				requireBinaryTableBudget(size, label, structureBytes);
				return range.offset;
			}
		};
		createBinaryReaderCache = (little, format) => {
			const readers = new WeakMap();
			return (bytes) => {
				let reader = readers.get(bytes);
				if (reader === undefined) {
					reader = new BinaryReader(bufferView(bytes), little, format);
					readers.set(bytes, reader);
				}
				return reader;
			};
		};
		requireBinaryTableBudget = (size, label, structureBytes = DEFAULT_NATIVE_STRUCTURE_BYTES) => {
			if (size > BigInt(structureBytes)) throw nativeStructureFailure(label, size, structureBytes);
		};
		declaredFileRange = (fileBytes, offset, size) => {
			if (offset < 0n || size < 0n || offset > BigInt(Number.MAX_SAFE_INTEGER) || size > BigInt(Number.MAX_SAFE_INTEGER) || offset > BigInt(fileBytes) || size > BigInt(fileBytes) - offset) return {
				offset: 0,
				size: 0,
				file_backed: false
			};
			return {
				offset: Number(offset),
				size: Number(size),
				file_backed: size > 0n
			};
		};
		mappedFileOffset = (mappings, address, size, zeroFills = []) => {
			const mapped = resolveMappedFileOffset(mappings, address, size, zeroFills);
			if (mapped.ok) return mapped.value;
			const { reason, message } = mapped.error;
			if (reason === "invalid-size") throw new BinaryFormatFailure("malformed", message);
			throw new BinaryMappingFailure(reason, message);
		};
		prefixReach = (spans) => {
			const sorted = [...spans].sort((left, right) => left.start < right.start ? -1 : left.start > right.start ? 1 : 0);
			const starts = [];
			const reach = [];
			let furthest = -1n;
			for (const span of sorted) {
				if (span.end > furthest) furthest = span.end;
				starts.push(span.start);
				reach.push(furthest);
			}
			return {
				starts,
				reach
			};
		};
		createFileMappingIndex = (mappings, zeroFills = []) => {
			const backed = mappings.filter((mapping) => mapping.size > 0).map((mapping) => ({
				start: mapping.address,
				end: mapping.address + BigInt(mapping.size),
				translation: BigInt(mapping.offset) - mapping.address
			}));
			const zeroFilled = prefixReach(zeroFills.filter((zeroFill) => zeroFill.size > 0n).map((zeroFill) => ({
				start: zeroFill.address,
				end: zeroFill.address + zeroFill.size
			})));
			const events = new Map();
			const event = (at) => {
				let entry = events.get(at);
				if (entry === undefined) {
					entry = {
						add: [],
						remove: []
					};
					events.set(at, entry);
				}
				return entry;
			};
			for (const span of backed) {
				event(span.start).add.push(span.translation);
				event(span.end).remove.push(span.translation);
			}
			const boundaries = [...events.keys()].sort((left, right) => left < right ? -1 : left > right ? 1 : 0);
			const active = new Map();
			const translations = [];
			for (const boundary of boundaries) {
				const entry = events.get(boundary);
				for (const translation of entry?.remove ?? []) {
					const count = (active.get(translation) ?? 0) - 1;
					if (count === 0) active.delete(translation);
					else active.set(translation, count);
				}
				for (const translation of entry?.add ?? []) active.set(translation, (active.get(translation) ?? 0) + 1);
				translations.push(active.size === 0 ? undefined : active.size === 1 ? active.keys().next().value : null);
			}
			const runEnd = boundaries.map(() => 0n);
			for (let index = boundaries.length - 1; index >= 0; index--) {
				const next = boundaries[index + 1];
				const translation = translations[index];
				runEnd[index] = next === undefined ? boundaries[index] : translation !== null && translation !== undefined && translations[index + 1] === translation ? runEnd[index + 1] : next;
			}
			const ambiguousPrefix = [0];
			const previousMapped = [];
			const nextMapped = [];
			const translationRuns = [];
			let previous = -1;
			let run = 0;
			let previousTranslation;
			for (const [index, translation] of translations.entries()) {
				ambiguousPrefix.push((ambiguousPrefix[index] ?? 0) + (translation === null ? 1 : 0));
				if (typeof translation === "bigint") {
					if (translation !== previousTranslation) run += 1;
					previousTranslation = translation;
					previous = index;
				}
				previousMapped.push(previous);
				translationRuns.push(run);
			}
			let next = translations.length;
			for (let index = translations.length - 1; index >= 0; index--) {
				if (typeof translations[index] === "bigint") next = index;
				nextMapped[index] = next;
			}
			const tryOffset = (address, size) => {
				if (!Number.isSafeInteger(size) || size <= 0) return mappedFileOffset(mappings, address, size, zeroFills);
				const end = address + BigInt(size);
				const interval = lastAtOrBelow(boundaries, address);
				const lower = Math.max(0, interval);
				const upper = lastAtOrBelow(boundaries, end - 1n);
				const first = nextMapped[lower] ?? translations.length;
				const last = previousMapped[upper] ?? -1;
				if ((ambiguousPrefix[upper + 1] ?? 0) - (ambiguousPrefix[lower] ?? 0) > 0 || first <= upper && last >= lower && translationRuns[first] !== translationRuns[last]) throw new BinaryMappingFailure("ambiguous", "Virtual span has ambiguous or noncontiguous file mappings");
				const translation = translations[interval];
				if (typeof translation !== "bigint" || runEnd[interval] < end) return undefined;
				const zeroFill = lastAtOrBelow(zeroFilled.starts, end - 1n);
				if (zeroFill >= 0 && zeroFilled.reach[zeroFill] > address) throw new BinaryMappingFailure("ambiguous", "Virtual address has ambiguous file and zero-fill mappings");
				return Number(address + translation);
			};
			const offset = (address, size) => {
				const resolved = tryOffset(address, size);
				if (resolved === undefined) throw new BinaryMappingFailure("unmapped", "Virtual address or string range is not file mapped");
				return resolved;
			};
			const prefix = (address, maximumBytes) => {
				if (!Number.isSafeInteger(maximumBytes) || maximumBytes < 1) return null;
				const interval = lastAtOrBelow(boundaries, address);
				const translation = translations[interval];
				if (typeof translation !== "bigint") return null;
				const zeroFill = lastAtOrBelow(zeroFilled.starts, address);
				if (zeroFill >= 0 && zeroFilled.reach[zeroFill] > address) return null;
				const mappingEnd = runEnd[interval];
				const zeroFillStart = zeroFilled.starts[zeroFill + 1];
				const backingEnd = zeroFillStart !== undefined && zeroFillStart < mappingEnd ? zeroFillStart : mappingEnd;
				const limit = address + BigInt(maximumBytes);
				const end = backingEnd < limit ? backingEnd : limit;
				return {
					address,
					offset: Number(address + translation),
					size: Number(end - address)
				};
			};
			const access = {
				offset,
				rangeAt: (address, maximum) => {
					const start = offset(address, 1);
					const interval = lastAtOrBelow(boundaries, address);
					return {
						offset: start,
						size: Math.min(maximum, Number(runEnd[interval] - address))
					};
				}
			};
			return {
				offset,
				tryOffset,
				prefix,
				readCString: (bytes, address, maximumBytes) => readMappedString(bytes, access, address, maximumBytes),
				readCStringFromReader: (readPrefix, address, maximumBytes) => readMappedStringFromReader(readPrefix, access, address, maximumBytes)
			};
		};
		readMappedString = (bytes, access, address, maximumBytes) => {
			const chunks = [];
			let length = 0;
			while (length <= maximumBytes) {
				const cursor = address + BigInt(length);
				const { offset, size } = access.rangeAt(cursor, maximumBytes + 1 - length);
				const chunk = bytes.subarray(offset, offset + size);
				const terminator = chunk.indexOf(0);
				const consumed = terminator < 0 ? size : terminator + 1;
				access.offset(cursor, consumed);
				if (terminator >= 0) {
					const tail = chunk.subarray(0, terminator);
					if (chunks.length === 0) return tail;
					chunks.push(tail);
					return Buffer.concat(chunks, length + terminator);
				}
				chunks.push(chunk);
				length += size;
			}
			throw binaryStringReadLimit(maximumBytes);
		};
		readMappedStringFromReader = async (readPrefix, access, address, maximumBytes) => {
			const chunks = [];
			let length = 0;
			while (length <= maximumBytes) {
				const cursor = address + BigInt(length);
				const { offset, size } = access.rangeAt(cursor, maximumBytes + 1 - length);
				const chunk = await readPrefix(offset, size);
				if (chunk.length === 0 || chunk.length > size) throw new BinaryFormatFailure("truncated", "Mapped string reader did not supply an admitted byte prefix");
				const terminator = chunk.indexOf(0);
				const consumed = terminator < 0 ? chunk.length : terminator + 1;
				access.offset(cursor, consumed);
				if (terminator >= 0) {
					const tail = chunk.subarray(0, terminator);
					if (chunks.length === 0) return tail;
					chunks.push(tail);
					return Buffer.concat(chunks, length + terminator);
				}
				chunks.push(chunk);
				length += chunk.length;
			}
			throw binaryStringReadLimit(maximumBytes);
		};
		isZeroFilledSpan = (mappings, zeroFills, address, size) => {
			const bytes = BigInt(size);
			if (!zeroFills.some((mapping) => address >= mapping.address && address + bytes <= mapping.address + mapping.size)) return false;
			for (const mapping of mappings) {
				if (spansOverlap(address, bytes, mapping.address, BigInt(mapping.size))) throw new BinaryMappingFailure("ambiguous", "Virtual address has ambiguous file and zero-fill mappings");
			}
			return true;
		};
	})))();
}

// dist/domain/symlinkTarget.js
var observedSymlinkTarget;
function init_symlinkTarget() {
	return (init_symlinkTarget = __esmMin((() => {
		init_strictUtf8();
		observedSymlinkTarget = (raw) => {
			return {
				text: isStrictUtf8(raw) ? raw.toString("utf8") : null,
				hex: raw.toString("hex")
			};
		};
	})))();
}

// dist/kernel/reportedSystemCode.js
var readStringCode, reportedSystemCode, systemCodeFromError;
function init_reportedSystemCode() {
	return (init_reportedSystemCode = __esmMin((() => {
		readStringCode = (value) => {
			if (!("code" in value)) return undefined;
			const code = value.code;
			return typeof code === "string" ? code : undefined;
		};
		reportedSystemCode = (cause) => typeof cause === "object" && cause !== null ? readStringCode(cause) : undefined;
		systemCodeFromError = (cause) => cause instanceof Error ? readStringCode(cause) : undefined;
	})))();
}

// dist/domain/analysisErrorCleanup.js
var analysisErrorWithCleanupFailure, analysisErrorWithCleanupDependencies, analysisErrorWithCloseRejection, analysisErrorWithCloseRejections, providerCleanupErrorFromFailures, providerCleanupErrorFromCloseRejections, withInheritedCleanupOwnership, withDelegatedCleanupOwner, withSecondaryCleanupFailure;
function init_analysisErrorCleanup() {
	return (init_analysisErrorCleanup = __esmMin((() => {
		init_providerAdapterError();
		init_providerCleanupError();
		init_analysisErrorProjection();
		init_analysisErrorPresentation();
		analysisErrorWithCleanupFailure = (primary, cleanup, operation = "close_binary") => new ProviderAdapterError(cleanup instanceof ProviderAdapterError ? cleanup.providerId : "rea", operation, {
			cleanupPrimary: primary,
			cause: new AggregateError([primary, cleanup], "Analysis failed and cleanup remains incomplete.", { cause: primary }),
			...composedCallerGuidance({
				message: primary,
				remediation: cleanup
			}),
			...primary.capturedOutput === undefined ? {} : { capturedOutput: primary.capturedOutput },
			...primary.partialObservation === undefined ? {} : { partialObservation: primary.partialObservation },
			cleanup: {
				reason: cleanup.cleanup?.reason ?? analysisErrorUserMessage(cleanup, "invocation"),
				resources: [...new Set([...primary.cleanupIncomplete ? primary.cleanupResources : [], ...cleanup.cleanupResources])]
			},
			...childFailureDiagnostics({
				primary_error: {
					error: primary,
					omitRecovery: true,
					...primary.capturedOutput === undefined ? {} : { capturedOutput: "omit" }
				},
				cleanup_error: { error: cleanup }
			})
		});
		analysisErrorWithCleanupDependencies = (primary, cleanup, operation = "close_binary", compose) => {
			const failure = compose?.(primary, cleanup) ?? analysisErrorWithCleanupFailure(primary, cleanup, operation);
			return failure === cleanup || failure === primary ? failure : failure.bindCleanupDependencies([primary, cleanup]);
		};
		analysisErrorWithCloseRejection = (primary, rejection, operation = "close_binary") => rejection.cleanupIncomplete ? analysisErrorWithCleanupDependencies(primary, rejection, operation) : analysisErrorWithCleanupFailure(primary, rejection, operation);
		analysisErrorWithCloseRejections = (first, second, operation = "close_binary") => first.cleanupIncomplete ? analysisErrorWithCloseRejection(first, second, operation) : analysisErrorWithCleanupFailure(first, second, operation);
		providerCleanupErrorFromFailures = (providerId, failures, diagnostics, options) => new ProviderCleanupError(providerId, [...new Set(failures.flatMap((failure) => failure.cleanupResources))], typeof diagnostics === "string" ? { reason: diagnostics } : diagnostics, {
			operation: options.operation,
			cause: new AggregateError(options.causes ?? failures, options.message),
			...options.remediationAction === undefined ? {} : { remediationAction: options.remediationAction }
		}).bindCleanupDependencies(failures);
		providerCleanupErrorFromCloseRejections = (providerId, rejections, diagnostics, options) => {
			const owners = rejections.flatMap(({ cleanupOwner }) => cleanupOwner === undefined ? [] : [cleanupOwner]);
			const resources = () => [...new Set(rejections.flatMap(({ cleanupOwner, unconfirmedResources }) => {
				if (cleanupOwner === undefined) return unconfirmedResources ?? [];
				return cleanupOwner.cleanupIncomplete ? cleanupOwner.cleanupResources : [];
			}))];
			const aggregate = new ProviderCleanupError(providerId, resources(), diagnostics, {
				operation: options.operation,
				...options.invocationDiagnostics === undefined ? {} : { invocationDiagnostics: options.invocationDiagnostics },
				cause: new AggregateError(rejections.map(({ cause }) => cause), options.message),
				...options.remediationAction === undefined ? {} : { remediationAction: options.remediationAction }
			});
			if (owners.length === rejections.length) return aggregate.bindCleanupDependencies(owners);
			if (owners.length > 0) aggregate.bindCleanupResourceOwner({ get cleanupResources() {
				return resources();
			} });
			return aggregate;
		};
		withInheritedCleanupOwnership = (failure, owner) => owner.cleanupIncomplete ? failure.bindCleanupDependencies([owner]) : failure;
		withDelegatedCleanupOwner = (failure, owner) => failure.bindCleanupDependencies([owner]).bindCleanupResourceOwner(owner);
		withSecondaryCleanupFailure = (primary, cleanup) => primary.retainSecondaryFailure(cleanup).bindCleanupDependencies([cleanup]);
	})))();
}

// dist/domain/canonicalDigest.js
var digestCanonicalValue, prefixedCanonicalId, serializeCanonicalValue, canonicalJsonSerializer, CanonicalDigestError, emitCanonical;
function init_canonicalDigest() {
	return (init_canonicalDigest = __esmMin((() => {
		init_sha256Hex();
		digestCanonicalValue = (value, context = "Comparison") => {
			if (typeof value === "number" && !Number.isFinite(value)) throw new CanonicalDigestError(Number.isNaN(value) ? "nan" : "infinity");
			if (value === null || typeof value !== "object") {
				const encoded = JSON.stringify(value);
				if (encoded === undefined) throw new TypeError(`${context} could not canonicalize data`);
				return sha256Hex(encoded);
			}
			const hash = createHash("sha256");
			let buffered = "";
			const flush = () => {
				if (buffered.length === 0) return;
				hash.update(buffered);
				buffered = "";
			};
			const emit = (part) => {
				if (part.length >= 8192) {
					flush();
					hash.update(part);
					return;
				}
				buffered += part;
				if (buffered.length >= 8192) flush();
			};
			const encoded = emitCanonical(value, emit, new Set());
			if (!encoded) throw new TypeError(`${context} could not canonicalize data`);
			flush();
			return hash.digest("hex");
		};
		prefixedCanonicalId = (prefix, facts) => `${prefix}_${digestCanonicalValue(facts)}`;
		serializeCanonicalValue = (value) => {
			let text = "";
			const encoded = emitCanonical(value, (part) => {
				text += part;
			}, new Set());
			return encoded ? text : undefined;
		};
		canonicalJsonSerializer = (failureMessage) => (value) => {
			const text = serializeCanonicalValue(value);
			if (text === undefined) throw new TypeError(failureMessage);
			return text;
		};
		CanonicalDigestError = class extends Error {
			code;
			_tag = "CanonicalDigestError";
			constructor(code) {
				super({
					nan: "NaN is not allowed",
					infinity: "Infinity is not allowed",
					circular: "Circular reference detected"
				}[code]);
				this.code = code;
				this.name = "CanonicalDigestError";
			}
		};
		emitCanonical = (value, emit, ancestors) => {
			if (typeof value === "number" && !Number.isFinite(value)) throw new CanonicalDigestError(Number.isNaN(value) ? "nan" : "infinity");
			if (value === null || typeof value !== "object") {
				const encoded = JSON.stringify(value);
				if (encoded === undefined) return false;
				emit(encoded);
				return true;
			}
			if (ancestors.has(value)) throw new CanonicalDigestError("circular");
			ancestors.add(value);
			try {
				if ("toJSON" in value && typeof value.toJSON === "function") {
					const normalized = value.toJSON();
					return emitCanonical(normalized, emit, ancestors);
				}
				if (Array.isArray(value)) {
					emit("[");
					const length = value.length;
					for (let index = 0; index < length; index += 1) {
						if (index > 0) emit(",");
						if (!(index in value)) continue;
						const item = value[index];
						emitCanonical(item === undefined || typeof item === "symbol" ? null : item, emit, ancestors);
					}
					emit("]");
				} else {
					emit("{");
					let first = true;
					const record = value;
					const keys = Object.keys(record);
					if (keys.length === 2) {
						if (keys[0] > keys[1]) {
							const firstKey = keys[0];
							keys[0] = keys[1];
							keys[1] = firstKey;
						}
					} else if (keys.length > 2) {
						keys.sort();
					}
					for (let index = 0; index < keys.length; index += 1) {
						const key = keys[index];
						if (record[key] === undefined || typeof record[key] === "symbol") continue;
						const item = record[key];
						if (!first) emit(",");
						first = false;
						emit(JSON.stringify(key));
						emit(":");
						if (!emitCanonical(item, emit, ancestors)) emit("undefined");
					}
					emit("}");
				}
				return true;
			} finally {
				ancestors.delete(value);
			}
		};
	})))();
}

// dist/domain/artifactIdentity.js
var logicalPathNfc, normalizeJoinedLogicalPath, logicalPathEscapesRoot, artifactIdForContent, artifactIdForNode, occurrenceIdForLocation, artifactGraphDigest, artifactManifestId, artifactContradictionId, artifactEdgeId;
function init_artifactIdentity() {
	return (init_artifactIdentity = __esmMin((() => {
		init_artifactIntegrity();
		init_canonicalDigest();
		logicalPathNfc = (value) => value.normalize("NFC");
		normalizeJoinedLogicalPath = (value) => {
			if (value.includes("\0")) return value;
			return logicalPathNfc(posix.normalize(value).replace(/^\.\//u, ""));
		};
		logicalPathEscapesRoot = (path) => path.includes("\0") || path === ".." || path.startsWith("../") || path.startsWith("/");
		artifactIdForContent = (sha256) => `art_${digestCanonicalValue({ sha256 }, "Artifact")}`;
		artifactIdForNode = (node) => node.content_state === "virtual" ? `art_${digestCanonicalValue({
			sha256: node.sha256,
			content_state: "virtual"
		}, "Artifact")}` : artifactIdForContent(node.sha256);
		occurrenceIdForLocation = (input) => input.logicalPath === "." ? `occ_${digestCanonicalValue({ root: input.rootArtifactId }, "Artifact")}` : `occ_${digestCanonicalValue({
			root_artifact_id: input.rootArtifactId,
			logical_path: input.logicalPath,
			entry_kind: input.entryKind,
			...input.duplicateOrdinal === undefined ? {} : { duplicate_ordinal: input.duplicateOrdinal }
		}, "Artifact")}`;
		artifactGraphDigest = (input) => digestCanonicalValue({
			nodes: input.nodes,
			occurrences: input.occurrences,
			edges: input.edges,
			integrity_contradictions: input.contradictions
		}, "Artifact");
		artifactManifestId = (rootArtifactId, graphSha256) => `agm_${digestCanonicalValue({
			root_artifact_id: rootArtifactId,
			graph_sha256: graphSha256
		}, "Artifact")}`;
		artifactContradictionId = (input) => `ic_${digestCanonicalValue({
			root_artifact_id: input.rootArtifactId,
			logical_path: input.logicalPath,
			...artifactIntegrityPairOf(input.integrity)
		}, "Artifact")}`;
		artifactEdgeId = (edge, occurrence) => `edge_${digestCanonicalValue({
			parent_artifact_id: edge.parent_artifact_id,
			child_artifact_id: occurrence.artifact_id,
			relation: edge.relation,
			occurrence_id: edge.occurrence_id,
			logical_path: occurrence.logical_path
		}, "Artifact")}`;
	})))();
}

// dist/domain/unicodeCodePointOrder.js
var compareUnicodeCodePoints, compositeKey;
function init_unicodeCodePointOrder() {
	return (init_unicodeCodePointOrder = __esmMin((() => {
		compareUnicodeCodePoints = (left, right) => {
			if (left === right) return 0;
			let leftIndex = 0;
			let rightIndex = 0;
			while (leftIndex < left.length && rightIndex < right.length) {
				const leftPoint = left.codePointAt(leftIndex) ?? 0;
				const rightPoint = right.codePointAt(rightIndex) ?? 0;
				const difference = leftPoint - rightPoint;
				if (difference !== 0) return difference;
				leftIndex += leftPoint > 65535 ? 2 : 1;
				rightIndex += rightPoint > 65535 ? 2 : 1;
			}
			if (leftIndex === left.length && rightIndex === right.length) return 0;
			return leftIndex === left.length ? -1 : 1;
		};
		compositeKey = (parts) => JSON.stringify(parts);
	})))();
}

// dist/domain/portablePathSegment.js
var windowsDestinationPathIssue, WINDOWS_RESERVED_FILENAME_CHARACTER, hasWindowsReservedFilenameCharacter, hasWindowsTrailingDotOrSpace, isWindowsNullDeviceName, WINDOWS_DEVICE_NAME_STEMS, WINDOWS_RESERVED_DEVICE_NAME, isPortablePathSegment;
function init_portablePathSegment() {
	return (init_portablePathSegment = __esmMin((() => {
		windowsDestinationPathIssue = (path) => {
			if (path.includes("\\")) return "backslash";
			if (path.includes(":")) return "colon";
			if (/[\u0001-\u001f]/u.test(path)) return "control";
			return undefined;
		};
		WINDOWS_RESERVED_FILENAME_CHARACTER = /[*?"<>|]/u;
		hasWindowsReservedFilenameCharacter = (name) => WINDOWS_RESERVED_FILENAME_CHARACTER.test(name);
		hasWindowsTrailingDotOrSpace = (name) => /[. ]$/u.test(name);
		isWindowsNullDeviceName = (name) => /^nul$/iu.test(name);
		WINDOWS_DEVICE_NAME_STEMS = "con|conin\\$|conout\\$|prn|aux|nul|com[0-9¹²³]|lpt[0-9¹²³]";
		WINDOWS_RESERVED_DEVICE_NAME = new RegExp(`^(?:${WINDOWS_DEVICE_NAME_STEMS})(?: *\\.|$)`, "iu");
		isPortablePathSegment = (segment) => segment.length > 0 && segment !== "." && segment !== ".." && !segment.includes("/") && !segment.includes("\0") && windowsDestinationPathIssue(segment) === undefined && !WINDOWS_RESERVED_FILENAME_CHARACTER.test(segment) && !WINDOWS_RESERVED_DEVICE_NAME.test(segment) && !hasWindowsTrailingDotOrSpace(segment);
	})))();
}

// dist/domain/zip/zipExtraFields.js
var ZIP_EXTRA_FIELD, lastZipExtraField;
function init_zipExtraFields() {
	return (init_zipExtraFields = __esmMin((() => {
		init_result();
		ZIP_EXTRA_FIELD = {
			headerBytes: 4,
			idOffset: 0,
			sizeOffset: 2,
			zip64: 1,
			unicodePath: 28789
		};
		lastZipExtraField = (reader, start, end, kind) => {
			let selected;
			for (let at = start; at + ZIP_EXTRA_FIELD.headerBytes <= end;) {
				const payload = at + ZIP_EXTRA_FIELD.headerBytes;
				const next = payload + reader.u16(at + ZIP_EXTRA_FIELD.sizeOffset);
				if (next > end) return err("overrun");
				if (reader.u16(at + ZIP_EXTRA_FIELD.idOffset) === kind) selected = {
					start: payload,
					end: next
				};
				at = next;
			}
			return ok(selected);
		};
	})))();
}

// dist/domain/zip/zipLocalHeader.js
var ZIP_LOCAL_HEADER_BYTES, ZIP_LOCAL_HEADER_SIGNATURE, zipLocalDataOffset;
function init_zipLocalHeader() {
	return (init_zipLocalHeader = __esmMin((() => {
		ZIP_LOCAL_HEADER_BYTES = 30;
		ZIP_LOCAL_HEADER_SIGNATURE = 67324752;
		zipLocalDataOffset = (header, offset) => header.bytes.length >= 30 && header.u32(0) === 67324752 ? offset + 30 + header.u16(26) + header.u16(28) : undefined;
	})))();
}

// dist/domain/zipEndOfCentralDirectory.js
/**
* Observe complete classic records whose declared comment ends this window,
* latest first. Candidate recognition does not establish directory validity,
* ambiguity policy, disk support, or the meaning of Zip64 sentinel fields.
*/
function* zipEndOfCentralDirectoryCandidates(bytes) {
	const earliest = Math.max(0, bytes.byteLength - 22 - ZIP_MAX_COMMENT_BYTES);
	const tail = Buffer.from(bytes.buffer, bytes.byteOffset + earliest, bytes.byteLength - earliest);
	const reader = new BinaryReader(tail, true, "zip");
	for (let searchFrom = tail.length - 22; searchFrom >= 0;) {
		const offset = tail.lastIndexOf(EOCD_SIGNATURE, searchFrom);
		if (offset < 0) break;
		searchFrom = offset - 1;
		const commentLength = reader.u16(offset + 20);
		if (offset + 22 + commentLength !== tail.length) continue;
		yield {
			offset: earliest + offset,
			disk: reader.u16(offset + ZIP_CLASSIC_DISK_OFFSETS.disk),
			directoryDisk: reader.u16(offset + ZIP_CLASSIC_DISK_OFFSETS.directoryDisk),
			entriesOnDisk: reader.u16(offset + 8),
			totalEntries: reader.u16(offset + 10),
			directorySize: reader.u32(offset + 12),
			directoryOffset: reader.u32(offset + 16),
			commentLength
		};
	}
}
var ZIP_EOCD_BYTES, ZIP_MAX_COMMENT_BYTES, ZIP_CLASSIC_DIRECTORY_LIMITS, ZIP64_END, ZIP64_LOCATOR, zip64EndRecordOffsets, readZip64Locator, readZip64DirectoryRecord, EOCD_SIGNATURE, ZIP_CLASSIC_DISK_OFFSETS, ZIP_SINGLE_VOLUME, zipEndUsesSingleVolume, zip64LocatorUsesSingleVolume, zip64EndUsesSingleVolume;
function init_zipEndOfCentralDirectory() {
	return (init_zipEndOfCentralDirectory = __esmMin((() => {
		init_binaryContainer();
		init_result();
		ZIP_EOCD_BYTES = 22;
		ZIP_MAX_COMMENT_BYTES = 65535;
		ZIP_CLASSIC_DIRECTORY_LIMITS = {
			count: 65535,
			size: 0xffffffff,
			offset: 0xffffffff
		};
		ZIP64_END = {
			signature: 0x6064b50,
			fixedBytes: 56,
			sizePrefixBytes: 12,
			sizeOffset: 4,
			diskOffset: 16,
			directoryDiskOffset: 20,
			entriesOnDiskOffset: 24,
			totalEntriesOffset: 32,
			directorySizeOffset: 40,
			directoryOffset: 48
		};
		ZIP64_LOCATOR = {
			signature: 0x7064b50,
			bytes: 20,
			diskOffset: 4,
			recordOffset: 8,
			totalDisksOffset: 16
		};
		zip64EndRecordOffsets = (declared, locator) => {
			const fallback = locator - ZIP64_END.fixedBytes;
			return [declared <= BigInt(fallback) ? Number(declared) : -1, fallback];
		};
		readZip64Locator = (reader, offset) => {
			if (offset < 0 || offset + ZIP64_LOCATOR.bytes > reader.bytes.length || reader.u32(offset) !== ZIP64_LOCATOR.signature) return undefined;
			return {
				disk: reader.u32(offset + ZIP64_LOCATOR.diskOffset),
				totalDisks: reader.u32(offset + ZIP64_LOCATOR.totalDisksOffset),
				recordOffset: reader.word(offset + ZIP64_LOCATOR.recordOffset, 64)
			};
		};
		readZip64DirectoryRecord = (reader, offset, limit) => {
			const room = limit - offset;
			if (offset < 0 || Math.min(room, reader.bytes.length - offset) < ZIP64_END.fixedBytes) return err("fixed-fields");
			if (reader.u32(offset) !== ZIP64_END.signature) return err("signature");
			const bodyBytes = reader.word(offset + ZIP64_END.sizeOffset, 64);
			if (bodyBytes < BigInt(ZIP64_END.fixedBytes - ZIP64_END.sizePrefixBytes) || bodyBytes > BigInt(room - ZIP64_END.sizePrefixBytes)) return err("size");
			return ok({
				end: offset + ZIP64_END.sizePrefixBytes + Number(bodyBytes),
				disk: reader.u32(offset + ZIP64_END.diskOffset),
				directoryDisk: reader.u32(offset + ZIP64_END.directoryDiskOffset),
				entriesOnDisk: reader.word(offset + ZIP64_END.entriesOnDiskOffset, 64),
				totalEntries: reader.word(offset + ZIP64_END.totalEntriesOffset, 64),
				directorySize: reader.word(offset + ZIP64_END.directorySizeOffset, 64),
				directoryOffset: reader.word(offset + ZIP64_END.directoryOffset, 64)
			});
		};
		EOCD_SIGNATURE = Buffer.from([
			80,
			75,
			5,
			6
		]);
		ZIP_CLASSIC_DISK_OFFSETS = {
			disk: 4,
			directoryDisk: 6
		};
		ZIP_SINGLE_VOLUME = {
			classic: [0],
			zip64Classic: [0, 65535],
			zip64Locator: [[ZIP64_LOCATOR.diskOffset, 0], [ZIP64_LOCATOR.totalDisksOffset, 1]],
			zip64End: [[ZIP64_END.diskOffset, 0], [ZIP64_END.directoryDiskOffset, 0]]
		};
		zipEndUsesSingleVolume = ({ disk, directoryDisk }, layout = "classic") => {
			const allowed = ZIP_SINGLE_VOLUME[layout];
			return allowed.includes(disk) && allowed.includes(directoryDisk);
		};
		zip64LocatorUsesSingleVolume = ({ disk, totalDisks }) => disk === ZIP_SINGLE_VOLUME.zip64Locator[0][1] && totalDisks === ZIP_SINGLE_VOLUME.zip64Locator[1][1];
		zip64EndUsesSingleVolume = ({ disk, directoryDisk }) => disk === ZIP_SINGLE_VOLUME.zip64End[0][1] && directoryDisk === ZIP_SINGLE_VOLUME.zip64End[1][1];
	})))();
}

// dist/domain/artifactExpansionBudget.js
var ARTIFACT_EXPANSION_RATIO, MINIMUM_ARTIFACT_EXPANDED_BYTES, artifactExpansionBudgetBytes;
function init_artifactExpansionBudget() {
	return (init_artifactExpansionBudget = __esmMin((() => {
		ARTIFACT_EXPANSION_RATIO = 500;
		MINIMUM_ARTIFACT_EXPANDED_BYTES = 256 * 1024 * 1024;
		artifactExpansionBudgetBytes = (archiveBytes) => Math.max(MINIMUM_ARTIFACT_EXPANDED_BYTES, Math.min(Number.MAX_SAFE_INTEGER, Math.floor(archiveBytes) * ARTIFACT_EXPANSION_RATIO));
	})))();
}

// dist/domain/compression/zstandardFrameWire.js
/**
* RFC 8878 §3.1 frame extent after its magic. The caller supplies inspected
* fields and skips opaque bytes, which remain the native decoder's concern.
*/
function* zstandardFrameReads(kind, offset) {
	let cursor = offset + 4;
	const header = (length, inspect) => frameRead(length, inspect, "truncated_frame_header", offset);
	if (kind === "skippable") {
		const userSize = yield header(4, true);
		yield frameRead(u32(userSize, 0), false, "truncated_block", cursor + 4);
		return undefined;
	}
	const descriptor = (yield header(1, true))[0] ?? 0;
	if (descriptor & 8) return {
		code: "reserved_frame_descriptor",
		offset
	};
	const singleSegment = (descriptor & 32) !== 0;
	const dictionaryFlag = descriptor & 3;
	const dictionaryBytes = dictionaryFlag === 3 ? 4 : dictionaryFlag;
	const contentSizeFlag = descriptor >>> 6;
	const contentSizeBytes = contentSizeFlag === 0 ? Number(singleSegment) : 2 ** contentSizeFlag;
	const headerRest = Number(!singleSegment) + dictionaryBytes + contentSizeBytes;
	yield header(headerRest, false);
	cursor += 1 + headerRest;
	for (;;) {
		const block = u24(yield frameRead(3, true, "truncated_block", cursor), 0);
		const type = block >>> 1 & 3;
		if (type === 3) return {
			code: "reserved_block",
			offset: cursor
		};
		cursor += 3;
		const length = type === 1 ? 1 : block >>> 3;
		yield frameRead(length, false, "truncated_block", cursor);
		cursor += length;
		if (block & 1) break;
	}
	if (descriptor & 4) yield frameRead(4, false, "truncated_checksum", cursor);
	return undefined;
}
var ZSTD_MAGIC, ZSTD_MAGIC_BYTES, SKIPPABLE_MAGIC_MIN, SKIPPABLE_MAGIC_MAX, SKIPPABLE_MAGIC_REST, ZSTANDARD_MAGIC_BYTES, ZSTANDARD_TRUNCATION_REASONS, u24, u32, zstandardFrameMagicStatus, zstandardFrameKind, frameRead;
function init_zstandardFrameWire() {
	return (init_zstandardFrameWire = __esmMin((() => {
		ZSTD_MAGIC = 0xfd2fb528;
		ZSTD_MAGIC_BYTES = [
			40,
			181,
			47,
			253
		];
		SKIPPABLE_MAGIC_MIN = 407710288;
		SKIPPABLE_MAGIC_MAX = 407710303;
		SKIPPABLE_MAGIC_REST = [
			42,
			77,
			24
		];
		ZSTANDARD_MAGIC_BYTES = 4;
		ZSTANDARD_TRUNCATION_REASONS = [
			"truncated_frame_header",
			"truncated_block",
			"truncated_checksum"
		];
		u24 = (bytes, offset) => (bytes[offset] ?? 0) | (bytes[offset + 1] ?? 0) << 8 | (bytes[offset + 2] ?? 0) << 16;
		u32 = (bytes, offset) => (u24(bytes, offset) | (bytes[offset + 3] ?? 0) << 24) >>> 0;
		zstandardFrameMagicStatus = (bytes, offset) => {
			const remaining = bytes.length - offset;
			if (remaining <= 0) return "incomplete";
			if (remaining >= 4) {
				const magic = u32(bytes, offset);
				if (magic === ZSTD_MAGIC) return "zstd";
				if (magic >= SKIPPABLE_MAGIC_MIN && magic <= SKIPPABLE_MAGIC_MAX) return "skippable";
				return "none";
			}
			let matchesZstd = true;
			for (let index = 0; index < remaining; index += 1) if (bytes[offset + index] !== ZSTD_MAGIC_BYTES[index]) {
				matchesZstd = false;
				break;
			}
			if (matchesZstd) return "incomplete";
			const first = bytes[offset];
			if (first < 80 || first > 95) return "none";
			for (let index = 1; index < remaining; index += 1) if (bytes[offset + index] !== SKIPPABLE_MAGIC_REST[index - 1]) return "none";
			return "incomplete";
		};
		zstandardFrameKind = (bytes, offset) => {
			const status = zstandardFrameMagicStatus(bytes, offset);
			return status === "zstd" || status === "skippable" ? status : undefined;
		};
		frameRead = (length, inspect, eof, failureOffset) => ({
			length,
			inspect,
			eof,
			failureOffset
		});
	})))();
}

export { BinaryFormatFailure, BinaryMappingFailure, BinaryReader, BinaryResourceFailure, CanonicalDigestError, DEFAULT_NATIVE_STRUCTURE_BYTES, NATIVE_STRUCTURE_LIMIT, WINDOWS_DEVICE_NAME_STEMS, ZIP64_END, ZIP64_LOCATOR, ZIP_CLASSIC_DIRECTORY_LIMITS, ZIP_CLASSIC_DISK_OFFSETS, ZIP_EXTRA_FIELD, ZIP_LOCAL_HEADER_SIGNATURE, ZIP_MAX_COMMENT_BYTES, ZIP_SINGLE_VOLUME, ZSTANDARD_TRUNCATION_REASONS, absoluteCallerPath, absoluteCallerSelection, analysisErrorWithCleanupDependencies, analysisErrorWithCleanupFailure, analysisErrorWithCloseRejection, analysisErrorWithCloseRejections, appendCallerPath, appendToMapList, artifactContradictionId, artifactEdgeId, artifactExpansionBudgetBytes, artifactGraphDigest, artifactIdForContent, artifactIdForNode, artifactManifestId, binaryReadFailureMessage, binaryResourceAllowance, binaryResourceCeiling, binaryStringReadLimit, bufferView, canonicalJsonSerializer, compareUnicodeCodePoints, compositeKey, createBinaryReaderCache, createFileMappingIndex, declaredFileRange, digestCanonicalValue, ellipsisExcerpt, exactBinaryNumber, excerptEnd, excerptText, findDuplicateJsonMember, formattedEllipsisExcerpt, groupByNonNullKey, hasElfMagic, hasParentTraversal, hasWindowsReservedFilenameCharacter, hasWindowsTrailingDotOrSpace, hasXarMagic, imageFileMappings, imageSectionHoldsInstructions, init_analysisErrorCleanup, init_appendToMapList, init_artifactExpansionBudget, init_artifactIdentity, init_binaryContainer, init_callerPath, init_canonicalDigest, init_exactJsonNumber, init_excerpt, init_jsonDuplicateMember, init_portablePathSegment, init_reportedSystemCode, init_symlinkTarget, init_unicodeCodePointOrder, init_virtualFileMapping, init_zipEndOfCentralDirectory, init_zipExtraFields, init_zipLocalHeader, init_zstandardFrameWire, isBinaryFormatOrStringLimitFailure, isBinaryStringReadLimit, isExactJsonNumber, isNativeStructureFailure, isPortablePathSegment, isQualifiedCallerPath, isWindowsNullDeviceName, isZeroFilledSpan, lastAtOrBelow, lastZipExtraField, logicalPathEscapesRoot, logicalPathNfc, mappedFileOffset, matchesMagic, nativeStructureFailure, normalizeJoinedLogicalPath, observedSymlinkTarget, occurrenceIdForLocation, parseExactJson, parseJsonStringLiteral, parseJsonWithDuplicatePolicy, parseLastWinsJson, prefixedCanonicalId, providerCleanupErrorFromCloseRejections, providerCleanupErrorFromFailures, quotedExcerpt, readInt32At, readInt64At, readUint16At, readUint32At, readUint64At, readZip64DirectoryRecord, readZip64Locator, recordedJsonNumber, rejectMalformedBinary, reportedSystemCode, requireBinaryTableBudget, resolveMappedFileOffset, serializeCanonicalValue, systemCodeFromError, windowsDestinationPathIssue, withDelegatedCleanupOwner, withInheritedCleanupOwnership, withSecondaryCleanupFailure, zip64EndRecordOffsets, zip64EndUsesSingleVolume, zip64LocatorUsesSingleVolume, zipEndOfCentralDirectoryCandidates, zipEndUsesSingleVolume, zipLocalDataOffset, zstandardFrameKind, zstandardFrameMagicStatus, zstandardFrameReads };