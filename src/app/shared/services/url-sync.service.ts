import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { debounceTime, map, Observable, tap, zip } from 'rxjs';
import { inject, Injectable } from '@angular/core';

type ParserMap<T> = {
    [K in keyof T]?: (value: string) => T[K];
};

@Injectable()
export class UrlSyncService {
    private readonly route = inject(ActivatedRoute);
    private readonly router = inject(Router);

    sync<T>(form: FormGroup, parsers?: ParserMap<T>): Observable<[null, null]> {
        return zip([this.syncQueryParam(form), this.syncForm(form, parsers)]);
    }

    private syncForm<T>(form: FormGroup, parsers?: ParserMap<T>): Observable<null> {
        return this.route.queryParams.pipe(
            tap((params) => {
                if (parsers) {
                    const value = Object.keys(params).reduce((acc, key) => {
                        const parser = parsers[key as keyof T];

                        return {
                            ...acc,
                            [key as keyof T]: parser ? parser(params[key]) : params[key],
                        };
                    }, {} as Partial<T>);

                    form.patchValue(value);
                } else {
                    form.patchValue(params);
                }
            }),
            map(() => null),
        );
    }

    private syncQueryParam(form: FormGroup): Observable<null> {
        return form.valueChanges.pipe(
            debounceTime(100),
            tap((value) => {
                void this.router.navigate([], {
                    replaceUrl: true,
                    relativeTo: this.route,
                    queryParams: value,
                    queryParamsHandling: 'merge',
                });
            }),
            map(() => null),
        );
    }
}
