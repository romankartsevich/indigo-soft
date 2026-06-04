import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { debounceTime, filter, map, merge, Observable, switchMap, tap } from 'rxjs';
import { inject, Injectable } from '@angular/core';

type ParserMap<T> = {
    [K in keyof T]?: (value: string) => T[K];
};

@Injectable()
export class UrlSyncService {
    private readonly route = inject(ActivatedRoute);
    private readonly router = inject(Router);

    sync<T>(form: FormGroup, parsers?: ParserMap<T>): Observable<void> {
        return merge(this.syncQueryParam(form), this.syncForm(form, parsers));
    }

    private syncForm<T>(form: FormGroup, parsers?: ParserMap<T>): Observable<void> {
        return this.route.queryParams.pipe(
            map((params) => (parsers ? this.parseQueryParams(params, parsers) : params)),
            filter((params) => !this.isSameParams(params, form.getRawValue())),
            tap((params) => form.patchValue(params, { emitEvent: false })),
            map(() => void 0),
        );
    }

    private syncQueryParam(form: FormGroup): Observable<void> {
        return form.valueChanges.pipe(
            debounceTime(100),
            tap((value) => this.router.navigate([], {
                replaceUrl: true,
                relativeTo: this.route,
                queryParams: value,
                queryParamsHandling: 'merge',
            })),
            map(() => void 0),
        );
    }

    private parseQueryParams<T>(value: Params, parsers: ParserMap<T>): Partial<T> {
        return Object.keys(value).reduce((acc, key) => {
            const parser = parsers[key as keyof T];

            return {
                ...acc,
                [key as keyof T]: parser ? parser(value[key]) : value[key],
            };
        }, {} as Partial<T>);
    }

    private isSameParams(
        firstParams: Record<string, number | string | null>,
        secondParams: Record<string, number | string | null>,
    ): boolean {
        return Object.keys(secondParams).every((key) => {
            const firstValue = firstParams[key] ?? null;
            const secondValue = secondParams[key] ?? null;

            return firstValue === secondValue;
        });
    }
}
