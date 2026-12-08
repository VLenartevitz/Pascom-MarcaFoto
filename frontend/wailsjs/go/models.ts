export namespace app {
	
	export class BatchFailure {
	    input: string;
	    error: string;
	
	    static createFrom(source: any = {}) {
	        return new BatchFailure(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.input = source["input"];
	        this.error = source["error"];
	    }
	}
	export class BatchReport {
	    total: number;
	    done: number;
	    failed: number;
	    elapsed: number;
	    outDir: string;
	    failures: BatchFailure[];
	
	    static createFrom(source: any = {}) {
	        return new BatchReport(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.total = source["total"];
	        this.done = source["done"];
	        this.failed = source["failed"];
	        this.elapsed = source["elapsed"];
	        this.outDir = source["outDir"];
	        this.failures = this.convertValues(source["failures"], BatchFailure);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Config {
	    position: string;
	    sizePercent: number;
	    marginPercent: number;
	    opacity: number;
	    quality: number;
	    format: string;
	    workers: number;
	    overwrite: boolean;
	
	    static createFrom(source: any = {}) {
	        return new Config(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.position = source["position"];
	        this.sizePercent = source["sizePercent"];
	        this.marginPercent = source["marginPercent"];
	        this.opacity = source["opacity"];
	        this.quality = source["quality"];
	        this.format = source["format"];
	        this.workers = source["workers"];
	        this.overwrite = source["overwrite"];
	    }
	}
	export class PreviewResult {
	    base64: string;
	    width: number;
	    height: number;
	    error?: string;
	
	    static createFrom(source: any = {}) {
	        return new PreviewResult(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.base64 = source["base64"];
	        this.width = source["width"];
	        this.height = source["height"];
	        this.error = source["error"];
	    }
	}
	export class ScanResult {
	    files: string[];
	    count: number;
	    ignored: number;
	    invalid: number;
	    error?: string;
	
	    static createFrom(source: any = {}) {
	        return new ScanResult(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.files = source["files"];
	        this.count = source["count"];
	        this.ignored = source["ignored"];
	        this.invalid = source["invalid"];
	        this.error = source["error"];
	    }
	}

}

