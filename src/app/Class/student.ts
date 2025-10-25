export class Student {
    name: string;
    s: number;

    constructor (name: string, avgMark: number) {
        this.name = name;

        if (avgMark > 0 && avgMark <= 5)
            this.s = avgMark;
        else
            this.s = 2;
    }

    getScholarship(): number {
        return Math.round(3000 + 1000 * (this.s - 5));
    }

}

