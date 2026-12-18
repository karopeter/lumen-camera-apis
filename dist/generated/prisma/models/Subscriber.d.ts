import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SubscriberModel = runtime.Types.Result.DefaultSelection<Prisma.$SubscriberPayload>;
export type AggregateSubscriber = {
    _count: SubscriberCountAggregateOutputType | null;
    _avg: SubscriberAvgAggregateOutputType | null;
    _sum: SubscriberSumAggregateOutputType | null;
    _min: SubscriberMinAggregateOutputType | null;
    _max: SubscriberMaxAggregateOutputType | null;
};
export type SubscriberAvgAggregateOutputType = {
    id: number | null;
};
export type SubscriberSumAggregateOutputType = {
    id: number | null;
};
export type SubscriberMinAggregateOutputType = {
    id: number | null;
    email: string | null;
    createdAt: Date | null;
};
export type SubscriberMaxAggregateOutputType = {
    id: number | null;
    email: string | null;
    createdAt: Date | null;
};
export type SubscriberCountAggregateOutputType = {
    id: number;
    email: number;
    createdAt: number;
    _all: number;
};
export type SubscriberAvgAggregateInputType = {
    id?: true;
};
export type SubscriberSumAggregateInputType = {
    id?: true;
};
export type SubscriberMinAggregateInputType = {
    id?: true;
    email?: true;
    createdAt?: true;
};
export type SubscriberMaxAggregateInputType = {
    id?: true;
    email?: true;
    createdAt?: true;
};
export type SubscriberCountAggregateInputType = {
    id?: true;
    email?: true;
    createdAt?: true;
    _all?: true;
};
export type SubscriberAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubscriberWhereInput;
    orderBy?: Prisma.SubscriberOrderByWithRelationInput | Prisma.SubscriberOrderByWithRelationInput[];
    cursor?: Prisma.SubscriberWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SubscriberCountAggregateInputType;
    _avg?: SubscriberAvgAggregateInputType;
    _sum?: SubscriberSumAggregateInputType;
    _min?: SubscriberMinAggregateInputType;
    _max?: SubscriberMaxAggregateInputType;
};
export type GetSubscriberAggregateType<T extends SubscriberAggregateArgs> = {
    [P in keyof T & keyof AggregateSubscriber]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSubscriber[P]> : Prisma.GetScalarType<T[P], AggregateSubscriber[P]>;
};
export type SubscriberGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubscriberWhereInput;
    orderBy?: Prisma.SubscriberOrderByWithAggregationInput | Prisma.SubscriberOrderByWithAggregationInput[];
    by: Prisma.SubscriberScalarFieldEnum[] | Prisma.SubscriberScalarFieldEnum;
    having?: Prisma.SubscriberScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SubscriberCountAggregateInputType | true;
    _avg?: SubscriberAvgAggregateInputType;
    _sum?: SubscriberSumAggregateInputType;
    _min?: SubscriberMinAggregateInputType;
    _max?: SubscriberMaxAggregateInputType;
};
export type SubscriberGroupByOutputType = {
    id: number;
    email: string;
    createdAt: Date;
    _count: SubscriberCountAggregateOutputType | null;
    _avg: SubscriberAvgAggregateOutputType | null;
    _sum: SubscriberSumAggregateOutputType | null;
    _min: SubscriberMinAggregateOutputType | null;
    _max: SubscriberMaxAggregateOutputType | null;
};
export type GetSubscriberGroupByPayload<T extends SubscriberGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SubscriberGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SubscriberGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SubscriberGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SubscriberGroupByOutputType[P]>;
}>>;
export type SubscriberWhereInput = {
    AND?: Prisma.SubscriberWhereInput | Prisma.SubscriberWhereInput[];
    OR?: Prisma.SubscriberWhereInput[];
    NOT?: Prisma.SubscriberWhereInput | Prisma.SubscriberWhereInput[];
    id?: Prisma.IntFilter<"Subscriber"> | number;
    email?: Prisma.StringFilter<"Subscriber"> | string;
    createdAt?: Prisma.DateTimeFilter<"Subscriber"> | Date | string;
};
export type SubscriberOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SubscriberWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    email?: string;
    AND?: Prisma.SubscriberWhereInput | Prisma.SubscriberWhereInput[];
    OR?: Prisma.SubscriberWhereInput[];
    NOT?: Prisma.SubscriberWhereInput | Prisma.SubscriberWhereInput[];
    createdAt?: Prisma.DateTimeFilter<"Subscriber"> | Date | string;
}, "id" | "email">;
export type SubscriberOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.SubscriberCountOrderByAggregateInput;
    _avg?: Prisma.SubscriberAvgOrderByAggregateInput;
    _max?: Prisma.SubscriberMaxOrderByAggregateInput;
    _min?: Prisma.SubscriberMinOrderByAggregateInput;
    _sum?: Prisma.SubscriberSumOrderByAggregateInput;
};
export type SubscriberScalarWhereWithAggregatesInput = {
    AND?: Prisma.SubscriberScalarWhereWithAggregatesInput | Prisma.SubscriberScalarWhereWithAggregatesInput[];
    OR?: Prisma.SubscriberScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SubscriberScalarWhereWithAggregatesInput | Prisma.SubscriberScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Subscriber"> | number;
    email?: Prisma.StringWithAggregatesFilter<"Subscriber"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Subscriber"> | Date | string;
};
export type SubscriberCreateInput = {
    email: string;
    createdAt?: Date | string;
};
export type SubscriberUncheckedCreateInput = {
    id?: number;
    email: string;
    createdAt?: Date | string;
};
export type SubscriberUpdateInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubscriberUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubscriberCreateManyInput = {
    id?: number;
    email: string;
    createdAt?: Date | string;
};
export type SubscriberUpdateManyMutationInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubscriberUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubscriberCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SubscriberAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type SubscriberMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SubscriberMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SubscriberSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type SubscriberSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["subscriber"]>;
export type SubscriberSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["subscriber"]>;
export type SubscriberSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["subscriber"]>;
export type SubscriberSelectScalar = {
    id?: boolean;
    email?: boolean;
    createdAt?: boolean;
};
export type SubscriberOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "email" | "createdAt", ExtArgs["result"]["subscriber"]>;
export type $SubscriberPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Subscriber";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        email: string;
        createdAt: Date;
    }, ExtArgs["result"]["subscriber"]>;
    composites: {};
};
export type SubscriberGetPayload<S extends boolean | null | undefined | SubscriberDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SubscriberPayload, S>;
export type SubscriberCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SubscriberFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SubscriberCountAggregateInputType | true;
};
export interface SubscriberDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Subscriber'];
        meta: {
            name: 'Subscriber';
        };
    };
    findUnique<T extends SubscriberFindUniqueArgs>(args: Prisma.SelectSubset<T, SubscriberFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SubscriberClient<runtime.Types.Result.GetResult<Prisma.$SubscriberPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SubscriberFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SubscriberFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SubscriberClient<runtime.Types.Result.GetResult<Prisma.$SubscriberPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SubscriberFindFirstArgs>(args?: Prisma.SelectSubset<T, SubscriberFindFirstArgs<ExtArgs>>): Prisma.Prisma__SubscriberClient<runtime.Types.Result.GetResult<Prisma.$SubscriberPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SubscriberFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SubscriberFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SubscriberClient<runtime.Types.Result.GetResult<Prisma.$SubscriberPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SubscriberFindManyArgs>(args?: Prisma.SelectSubset<T, SubscriberFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubscriberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SubscriberCreateArgs>(args: Prisma.SelectSubset<T, SubscriberCreateArgs<ExtArgs>>): Prisma.Prisma__SubscriberClient<runtime.Types.Result.GetResult<Prisma.$SubscriberPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SubscriberCreateManyArgs>(args?: Prisma.SelectSubset<T, SubscriberCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SubscriberCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SubscriberCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubscriberPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SubscriberDeleteArgs>(args: Prisma.SelectSubset<T, SubscriberDeleteArgs<ExtArgs>>): Prisma.Prisma__SubscriberClient<runtime.Types.Result.GetResult<Prisma.$SubscriberPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SubscriberUpdateArgs>(args: Prisma.SelectSubset<T, SubscriberUpdateArgs<ExtArgs>>): Prisma.Prisma__SubscriberClient<runtime.Types.Result.GetResult<Prisma.$SubscriberPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SubscriberDeleteManyArgs>(args?: Prisma.SelectSubset<T, SubscriberDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SubscriberUpdateManyArgs>(args: Prisma.SelectSubset<T, SubscriberUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SubscriberUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SubscriberUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubscriberPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SubscriberUpsertArgs>(args: Prisma.SelectSubset<T, SubscriberUpsertArgs<ExtArgs>>): Prisma.Prisma__SubscriberClient<runtime.Types.Result.GetResult<Prisma.$SubscriberPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SubscriberCountArgs>(args?: Prisma.Subset<T, SubscriberCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SubscriberCountAggregateOutputType> : number>;
    aggregate<T extends SubscriberAggregateArgs>(args: Prisma.Subset<T, SubscriberAggregateArgs>): Prisma.PrismaPromise<GetSubscriberAggregateType<T>>;
    groupBy<T extends SubscriberGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SubscriberGroupByArgs['orderBy'];
    } : {
        orderBy?: SubscriberGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SubscriberGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSubscriberGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SubscriberFieldRefs;
}
export interface Prisma__SubscriberClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SubscriberFieldRefs {
    readonly id: Prisma.FieldRef<"Subscriber", 'Int'>;
    readonly email: Prisma.FieldRef<"Subscriber", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Subscriber", 'DateTime'>;
}
export type SubscriberFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubscriberSelect<ExtArgs> | null;
    omit?: Prisma.SubscriberOmit<ExtArgs> | null;
    where: Prisma.SubscriberWhereUniqueInput;
};
export type SubscriberFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubscriberSelect<ExtArgs> | null;
    omit?: Prisma.SubscriberOmit<ExtArgs> | null;
    where: Prisma.SubscriberWhereUniqueInput;
};
export type SubscriberFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubscriberSelect<ExtArgs> | null;
    omit?: Prisma.SubscriberOmit<ExtArgs> | null;
    where?: Prisma.SubscriberWhereInput;
    orderBy?: Prisma.SubscriberOrderByWithRelationInput | Prisma.SubscriberOrderByWithRelationInput[];
    cursor?: Prisma.SubscriberWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SubscriberScalarFieldEnum | Prisma.SubscriberScalarFieldEnum[];
};
export type SubscriberFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubscriberSelect<ExtArgs> | null;
    omit?: Prisma.SubscriberOmit<ExtArgs> | null;
    where?: Prisma.SubscriberWhereInput;
    orderBy?: Prisma.SubscriberOrderByWithRelationInput | Prisma.SubscriberOrderByWithRelationInput[];
    cursor?: Prisma.SubscriberWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SubscriberScalarFieldEnum | Prisma.SubscriberScalarFieldEnum[];
};
export type SubscriberFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubscriberSelect<ExtArgs> | null;
    omit?: Prisma.SubscriberOmit<ExtArgs> | null;
    where?: Prisma.SubscriberWhereInput;
    orderBy?: Prisma.SubscriberOrderByWithRelationInput | Prisma.SubscriberOrderByWithRelationInput[];
    cursor?: Prisma.SubscriberWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SubscriberScalarFieldEnum | Prisma.SubscriberScalarFieldEnum[];
};
export type SubscriberCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubscriberSelect<ExtArgs> | null;
    omit?: Prisma.SubscriberOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SubscriberCreateInput, Prisma.SubscriberUncheckedCreateInput>;
};
export type SubscriberCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SubscriberCreateManyInput | Prisma.SubscriberCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SubscriberCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubscriberSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SubscriberOmit<ExtArgs> | null;
    data: Prisma.SubscriberCreateManyInput | Prisma.SubscriberCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SubscriberUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubscriberSelect<ExtArgs> | null;
    omit?: Prisma.SubscriberOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SubscriberUpdateInput, Prisma.SubscriberUncheckedUpdateInput>;
    where: Prisma.SubscriberWhereUniqueInput;
};
export type SubscriberUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SubscriberUpdateManyMutationInput, Prisma.SubscriberUncheckedUpdateManyInput>;
    where?: Prisma.SubscriberWhereInput;
    limit?: number;
};
export type SubscriberUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubscriberSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SubscriberOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SubscriberUpdateManyMutationInput, Prisma.SubscriberUncheckedUpdateManyInput>;
    where?: Prisma.SubscriberWhereInput;
    limit?: number;
};
export type SubscriberUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubscriberSelect<ExtArgs> | null;
    omit?: Prisma.SubscriberOmit<ExtArgs> | null;
    where: Prisma.SubscriberWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubscriberCreateInput, Prisma.SubscriberUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SubscriberUpdateInput, Prisma.SubscriberUncheckedUpdateInput>;
};
export type SubscriberDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubscriberSelect<ExtArgs> | null;
    omit?: Prisma.SubscriberOmit<ExtArgs> | null;
    where: Prisma.SubscriberWhereUniqueInput;
};
export type SubscriberDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubscriberWhereInput;
    limit?: number;
};
export type SubscriberDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubscriberSelect<ExtArgs> | null;
    omit?: Prisma.SubscriberOmit<ExtArgs> | null;
};
