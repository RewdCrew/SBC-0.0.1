import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { AnalyticsEvent, AnalyticsEventInput, AnalyticsStats, Beatboxer, BeatboxerInput, BeatboxerUpdate, Booking, BookingInput, BookingStats, BookingUpdate, GetAnalyticsStatsParams, HealthStatus, ListBeatboxersParams, ListBookingsParams, ListProductsParams, PresskitAsset, PresskitAssetInput, PresskitAssetUpdate, Product, ProductInput, ProductUpdate, PushSubscribeBody, PushUnsubscribeBody, Review, ReviewInput, SeoMetadata, SeoMetadataInput, SiteContent, SiteContentInput, SubscribePush201, Video, VideoInput, VideoUpdate } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSubscribePushUrl: () => string;
/**
 * @summary Save a push subscription (admin auth required)
 */
export declare const subscribePush: (pushSubscribeBody: PushSubscribeBody, options?: RequestInit) => Promise<SubscribePush201>;
export declare const getSubscribePushMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof subscribePush>>, TError, {
        data: BodyType<PushSubscribeBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof subscribePush>>, TError, {
    data: BodyType<PushSubscribeBody>;
}, TContext>;
export type SubscribePushMutationResult = NonNullable<Awaited<ReturnType<typeof subscribePush>>>;
export type SubscribePushMutationBody = BodyType<PushSubscribeBody>;
export type SubscribePushMutationError = ErrorType<unknown>;
/**
* @summary Save a push subscription (admin auth required)
*/
export declare const useSubscribePush: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof subscribePush>>, TError, {
        data: BodyType<PushSubscribeBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof subscribePush>>, TError, {
    data: BodyType<PushSubscribeBody>;
}, TContext>;
export declare const getUnsubscribePushUrl: () => string;
/**
 * @summary Remove a push subscription
 */
export declare const unsubscribePush: (pushUnsubscribeBody: PushUnsubscribeBody, options?: RequestInit) => Promise<void>;
export declare const getUnsubscribePushMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof unsubscribePush>>, TError, {
        data: BodyType<PushUnsubscribeBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof unsubscribePush>>, TError, {
    data: BodyType<PushUnsubscribeBody>;
}, TContext>;
export type UnsubscribePushMutationResult = NonNullable<Awaited<ReturnType<typeof unsubscribePush>>>;
export type UnsubscribePushMutationBody = BodyType<PushUnsubscribeBody>;
export type UnsubscribePushMutationError = ErrorType<unknown>;
/**
* @summary Remove a push subscription
*/
export declare const useUnsubscribePush: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof unsubscribePush>>, TError, {
        data: BodyType<PushUnsubscribeBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof unsubscribePush>>, TError, {
    data: BodyType<PushUnsubscribeBody>;
}, TContext>;
export declare const getListBookingsUrl: (params?: ListBookingsParams) => string;
/**
 * @summary List all bookings (admin)
 */
export declare const listBookings: (params?: ListBookingsParams, options?: RequestInit) => Promise<Booking[]>;
export declare const getListBookingsQueryKey: (params?: ListBookingsParams) => readonly ["/api/bookings", ...ListBookingsParams[]];
export declare const getListBookingsQueryOptions: <TData = Awaited<ReturnType<typeof listBookings>>, TError = ErrorType<unknown>>(params?: ListBookingsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBookings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listBookings>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListBookingsQueryResult = NonNullable<Awaited<ReturnType<typeof listBookings>>>;
export type ListBookingsQueryError = ErrorType<unknown>;
/**
 * @summary List all bookings (admin)
 */
export declare function useListBookings<TData = Awaited<ReturnType<typeof listBookings>>, TError = ErrorType<unknown>>(params?: ListBookingsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBookings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateBookingUrl: () => string;
/**
 * @summary Submit a booking request (public)
 */
export declare const createBooking: (bookingInput: BookingInput, options?: RequestInit) => Promise<Booking>;
export declare const getCreateBookingMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createBooking>>, TError, {
        data: BodyType<BookingInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createBooking>>, TError, {
    data: BodyType<BookingInput>;
}, TContext>;
export type CreateBookingMutationResult = NonNullable<Awaited<ReturnType<typeof createBooking>>>;
export type CreateBookingMutationBody = BodyType<BookingInput>;
export type CreateBookingMutationError = ErrorType<unknown>;
/**
* @summary Submit a booking request (public)
*/
export declare const useCreateBooking: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createBooking>>, TError, {
        data: BodyType<BookingInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createBooking>>, TError, {
    data: BodyType<BookingInput>;
}, TContext>;
export declare const getGetBookingStatsUrl: () => string;
/**
 * @summary Booking statistics for admin dashboard
 */
export declare const getBookingStats: (options?: RequestInit) => Promise<BookingStats>;
export declare const getGetBookingStatsQueryKey: () => readonly ["/api/bookings/stats"];
export declare const getGetBookingStatsQueryOptions: <TData = Awaited<ReturnType<typeof getBookingStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBookingStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getBookingStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetBookingStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getBookingStats>>>;
export type GetBookingStatsQueryError = ErrorType<unknown>;
/**
 * @summary Booking statistics for admin dashboard
 */
export declare function useGetBookingStats<TData = Awaited<ReturnType<typeof getBookingStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBookingStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetBookingUrl: (id: number) => string;
/**
 * @summary Get a single booking (admin)
 */
export declare const getBooking: (id: number, options?: RequestInit) => Promise<Booking>;
export declare const getGetBookingQueryKey: (id: number) => readonly [`/api/bookings/${number}`];
export declare const getGetBookingQueryOptions: <TData = Awaited<ReturnType<typeof getBooking>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBooking>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getBooking>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetBookingQueryResult = NonNullable<Awaited<ReturnType<typeof getBooking>>>;
export type GetBookingQueryError = ErrorType<void>;
/**
 * @summary Get a single booking (admin)
 */
export declare function useGetBooking<TData = Awaited<ReturnType<typeof getBooking>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBooking>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateBookingUrl: (id: number) => string;
/**
 * @summary Update booking status (admin)
 */
export declare const updateBooking: (id: number, bookingUpdate: BookingUpdate, options?: RequestInit) => Promise<Booking>;
export declare const getUpdateBookingMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateBooking>>, TError, {
        id: number;
        data: BodyType<BookingUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateBooking>>, TError, {
    id: number;
    data: BodyType<BookingUpdate>;
}, TContext>;
export type UpdateBookingMutationResult = NonNullable<Awaited<ReturnType<typeof updateBooking>>>;
export type UpdateBookingMutationBody = BodyType<BookingUpdate>;
export type UpdateBookingMutationError = ErrorType<unknown>;
/**
* @summary Update booking status (admin)
*/
export declare const useUpdateBooking: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateBooking>>, TError, {
        id: number;
        data: BodyType<BookingUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateBooking>>, TError, {
    id: number;
    data: BodyType<BookingUpdate>;
}, TContext>;
export declare const getDeleteBookingUrl: (id: number) => string;
/**
 * @summary Delete a booking (admin)
 */
export declare const deleteBooking: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteBookingMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteBooking>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteBooking>>, TError, {
    id: number;
}, TContext>;
export type DeleteBookingMutationResult = NonNullable<Awaited<ReturnType<typeof deleteBooking>>>;
export type DeleteBookingMutationError = ErrorType<unknown>;
/**
* @summary Delete a booking (admin)
*/
export declare const useDeleteBooking: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteBooking>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteBooking>>, TError, {
    id: number;
}, TContext>;
export declare const getListProductsUrl: (params?: ListProductsParams) => string;
/**
 * @summary List all products
 */
export declare const listProducts: (params?: ListProductsParams, options?: RequestInit) => Promise<Product[]>;
export declare const getListProductsQueryKey: (params?: ListProductsParams) => readonly ["/api/products", ...ListProductsParams[]];
export declare const getListProductsQueryOptions: <TData = Awaited<ReturnType<typeof listProducts>>, TError = ErrorType<unknown>>(params?: ListProductsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listProducts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListProductsQueryResult = NonNullable<Awaited<ReturnType<typeof listProducts>>>;
export type ListProductsQueryError = ErrorType<unknown>;
/**
 * @summary List all products
 */
export declare function useListProducts<TData = Awaited<ReturnType<typeof listProducts>>, TError = ErrorType<unknown>>(params?: ListProductsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateProductUrl: () => string;
/**
 * @summary Create a product (admin)
 */
export declare const createProduct: (productInput: ProductInput, options?: RequestInit) => Promise<Product>;
export declare const getCreateProductMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createProduct>>, TError, {
        data: BodyType<ProductInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createProduct>>, TError, {
    data: BodyType<ProductInput>;
}, TContext>;
export type CreateProductMutationResult = NonNullable<Awaited<ReturnType<typeof createProduct>>>;
export type CreateProductMutationBody = BodyType<ProductInput>;
export type CreateProductMutationError = ErrorType<unknown>;
/**
* @summary Create a product (admin)
*/
export declare const useCreateProduct: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createProduct>>, TError, {
        data: BodyType<ProductInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createProduct>>, TError, {
    data: BodyType<ProductInput>;
}, TContext>;
export declare const getGetProductUrl: (id: number) => string;
/**
 * @summary Get a product
 */
export declare const getProduct: (id: number, options?: RequestInit) => Promise<Product>;
export declare const getGetProductQueryKey: (id: number) => readonly [`/api/products/${number}`];
export declare const getGetProductQueryOptions: <TData = Awaited<ReturnType<typeof getProduct>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProduct>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getProduct>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetProductQueryResult = NonNullable<Awaited<ReturnType<typeof getProduct>>>;
export type GetProductQueryError = ErrorType<void>;
/**
 * @summary Get a product
 */
export declare function useGetProduct<TData = Awaited<ReturnType<typeof getProduct>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProduct>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateProductUrl: (id: number) => string;
/**
 * @summary Update a product (admin)
 */
export declare const updateProduct: (id: number, productUpdate: ProductUpdate, options?: RequestInit) => Promise<Product>;
export declare const getUpdateProductMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateProduct>>, TError, {
        id: number;
        data: BodyType<ProductUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateProduct>>, TError, {
    id: number;
    data: BodyType<ProductUpdate>;
}, TContext>;
export type UpdateProductMutationResult = NonNullable<Awaited<ReturnType<typeof updateProduct>>>;
export type UpdateProductMutationBody = BodyType<ProductUpdate>;
export type UpdateProductMutationError = ErrorType<unknown>;
/**
* @summary Update a product (admin)
*/
export declare const useUpdateProduct: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateProduct>>, TError, {
        id: number;
        data: BodyType<ProductUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateProduct>>, TError, {
    id: number;
    data: BodyType<ProductUpdate>;
}, TContext>;
export declare const getDeleteProductUrl: (id: number) => string;
/**
 * @summary Delete a product (admin)
 */
export declare const deleteProduct: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteProductMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteProduct>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteProduct>>, TError, {
    id: number;
}, TContext>;
export type DeleteProductMutationResult = NonNullable<Awaited<ReturnType<typeof deleteProduct>>>;
export type DeleteProductMutationError = ErrorType<unknown>;
/**
* @summary Delete a product (admin)
*/
export declare const useDeleteProduct: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteProduct>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteProduct>>, TError, {
    id: number;
}, TContext>;
export declare const getListVideosUrl: () => string;
/**
 * @summary List video links
 */
export declare const listVideos: (options?: RequestInit) => Promise<Video[]>;
export declare const getListVideosQueryKey: () => readonly ["/api/videos"];
export declare const getListVideosQueryOptions: <TData = Awaited<ReturnType<typeof listVideos>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listVideos>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listVideos>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListVideosQueryResult = NonNullable<Awaited<ReturnType<typeof listVideos>>>;
export type ListVideosQueryError = ErrorType<unknown>;
/**
 * @summary List video links
 */
export declare function useListVideos<TData = Awaited<ReturnType<typeof listVideos>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listVideos>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateVideoUrl: () => string;
/**
 * @summary Add a video link (admin)
 */
export declare const createVideo: (videoInput: VideoInput, options?: RequestInit) => Promise<Video>;
export declare const getCreateVideoMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createVideo>>, TError, {
        data: BodyType<VideoInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createVideo>>, TError, {
    data: BodyType<VideoInput>;
}, TContext>;
export type CreateVideoMutationResult = NonNullable<Awaited<ReturnType<typeof createVideo>>>;
export type CreateVideoMutationBody = BodyType<VideoInput>;
export type CreateVideoMutationError = ErrorType<unknown>;
/**
* @summary Add a video link (admin)
*/
export declare const useCreateVideo: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createVideo>>, TError, {
        data: BodyType<VideoInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createVideo>>, TError, {
    data: BodyType<VideoInput>;
}, TContext>;
export declare const getUpdateVideoUrl: (id: number) => string;
/**
 * @summary Update a video link (admin)
 */
export declare const updateVideo: (id: number, videoUpdate: VideoUpdate, options?: RequestInit) => Promise<Video>;
export declare const getUpdateVideoMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateVideo>>, TError, {
        id: number;
        data: BodyType<VideoUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateVideo>>, TError, {
    id: number;
    data: BodyType<VideoUpdate>;
}, TContext>;
export type UpdateVideoMutationResult = NonNullable<Awaited<ReturnType<typeof updateVideo>>>;
export type UpdateVideoMutationBody = BodyType<VideoUpdate>;
export type UpdateVideoMutationError = ErrorType<unknown>;
/**
* @summary Update a video link (admin)
*/
export declare const useUpdateVideo: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateVideo>>, TError, {
        id: number;
        data: BodyType<VideoUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateVideo>>, TError, {
    id: number;
    data: BodyType<VideoUpdate>;
}, TContext>;
export declare const getDeleteVideoUrl: (id: number) => string;
/**
 * @summary Delete a video link (admin)
 */
export declare const deleteVideo: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteVideoMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteVideo>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteVideo>>, TError, {
    id: number;
}, TContext>;
export type DeleteVideoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteVideo>>>;
export type DeleteVideoMutationError = ErrorType<unknown>;
/**
* @summary Delete a video link (admin)
*/
export declare const useDeleteVideo: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteVideo>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteVideo>>, TError, {
    id: number;
}, TContext>;
export declare const getListPresskitAssetsUrl: () => string;
/**
 * @summary List press kit assets
 */
export declare const listPresskitAssets: (options?: RequestInit) => Promise<PresskitAsset[]>;
export declare const getListPresskitAssetsQueryKey: () => readonly ["/api/presskit"];
export declare const getListPresskitAssetsQueryOptions: <TData = Awaited<ReturnType<typeof listPresskitAssets>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPresskitAssets>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listPresskitAssets>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListPresskitAssetsQueryResult = NonNullable<Awaited<ReturnType<typeof listPresskitAssets>>>;
export type ListPresskitAssetsQueryError = ErrorType<unknown>;
/**
 * @summary List press kit assets
 */
export declare function useListPresskitAssets<TData = Awaited<ReturnType<typeof listPresskitAssets>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPresskitAssets>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreatePresskitAssetUrl: () => string;
/**
 * @summary Add a press kit asset (admin)
 */
export declare const createPresskitAsset: (presskitAssetInput: PresskitAssetInput, options?: RequestInit) => Promise<PresskitAsset>;
export declare const getCreatePresskitAssetMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPresskitAsset>>, TError, {
        data: BodyType<PresskitAssetInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createPresskitAsset>>, TError, {
    data: BodyType<PresskitAssetInput>;
}, TContext>;
export type CreatePresskitAssetMutationResult = NonNullable<Awaited<ReturnType<typeof createPresskitAsset>>>;
export type CreatePresskitAssetMutationBody = BodyType<PresskitAssetInput>;
export type CreatePresskitAssetMutationError = ErrorType<unknown>;
/**
* @summary Add a press kit asset (admin)
*/
export declare const useCreatePresskitAsset: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPresskitAsset>>, TError, {
        data: BodyType<PresskitAssetInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createPresskitAsset>>, TError, {
    data: BodyType<PresskitAssetInput>;
}, TContext>;
export declare const getUpdatePresskitAssetUrl: (id: number) => string;
/**
 * @summary Update a press kit asset (admin)
 */
export declare const updatePresskitAsset: (id: number, presskitAssetUpdate: PresskitAssetUpdate, options?: RequestInit) => Promise<PresskitAsset>;
export declare const getUpdatePresskitAssetMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updatePresskitAsset>>, TError, {
        id: number;
        data: BodyType<PresskitAssetUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updatePresskitAsset>>, TError, {
    id: number;
    data: BodyType<PresskitAssetUpdate>;
}, TContext>;
export type UpdatePresskitAssetMutationResult = NonNullable<Awaited<ReturnType<typeof updatePresskitAsset>>>;
export type UpdatePresskitAssetMutationBody = BodyType<PresskitAssetUpdate>;
export type UpdatePresskitAssetMutationError = ErrorType<unknown>;
/**
* @summary Update a press kit asset (admin)
*/
export declare const useUpdatePresskitAsset: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updatePresskitAsset>>, TError, {
        id: number;
        data: BodyType<PresskitAssetUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updatePresskitAsset>>, TError, {
    id: number;
    data: BodyType<PresskitAssetUpdate>;
}, TContext>;
export declare const getDeletePresskitAssetUrl: (id: number) => string;
/**
 * @summary Delete a press kit asset (admin)
 */
export declare const deletePresskitAsset: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeletePresskitAssetMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deletePresskitAsset>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deletePresskitAsset>>, TError, {
    id: number;
}, TContext>;
export type DeletePresskitAssetMutationResult = NonNullable<Awaited<ReturnType<typeof deletePresskitAsset>>>;
export type DeletePresskitAssetMutationError = ErrorType<unknown>;
/**
* @summary Delete a press kit asset (admin)
*/
export declare const useDeletePresskitAsset: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deletePresskitAsset>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deletePresskitAsset>>, TError, {
    id: number;
}, TContext>;
export declare const getListContentUrl: () => string;
/**
 * @summary List all editable site content sections
 */
export declare const listContent: (options?: RequestInit) => Promise<SiteContent[]>;
export declare const getListContentQueryKey: () => readonly ["/api/content"];
export declare const getListContentQueryOptions: <TData = Awaited<ReturnType<typeof listContent>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listContent>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listContent>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListContentQueryResult = NonNullable<Awaited<ReturnType<typeof listContent>>>;
export type ListContentQueryError = ErrorType<unknown>;
/**
 * @summary List all editable site content sections
 */
export declare function useListContent<TData = Awaited<ReturnType<typeof listContent>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listContent>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetContentUrl: (section: string) => string;
/**
 * @summary Get content for a specific section
 */
export declare const getContent: (section: string, options?: RequestInit) => Promise<SiteContent>;
export declare const getGetContentQueryKey: (section: string) => readonly [`/api/content/${string}`];
export declare const getGetContentQueryOptions: <TData = Awaited<ReturnType<typeof getContent>>, TError = ErrorType<void>>(section: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getContent>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getContent>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetContentQueryResult = NonNullable<Awaited<ReturnType<typeof getContent>>>;
export type GetContentQueryError = ErrorType<void>;
/**
 * @summary Get content for a specific section
 */
export declare function useGetContent<TData = Awaited<ReturnType<typeof getContent>>, TError = ErrorType<void>>(section: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getContent>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpsertContentUrl: (section: string) => string;
/**
 * @summary Create or update a section content (admin)
 */
export declare const upsertContent: (section: string, siteContentInput: SiteContentInput, options?: RequestInit) => Promise<SiteContent>;
export declare const getUpsertContentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof upsertContent>>, TError, {
        section: string;
        data: BodyType<SiteContentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof upsertContent>>, TError, {
    section: string;
    data: BodyType<SiteContentInput>;
}, TContext>;
export type UpsertContentMutationResult = NonNullable<Awaited<ReturnType<typeof upsertContent>>>;
export type UpsertContentMutationBody = BodyType<SiteContentInput>;
export type UpsertContentMutationError = ErrorType<unknown>;
/**
* @summary Create or update a section content (admin)
*/
export declare const useUpsertContent: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof upsertContent>>, TError, {
        section: string;
        data: BodyType<SiteContentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof upsertContent>>, TError, {
    section: string;
    data: BodyType<SiteContentInput>;
}, TContext>;
export declare const getListSeoMetadataUrl: () => string;
/**
 * @summary List all SEO metadata entries
 */
export declare const listSeoMetadata: (options?: RequestInit) => Promise<SeoMetadata[]>;
export declare const getListSeoMetadataQueryKey: () => readonly ["/api/seo"];
export declare const getListSeoMetadataQueryOptions: <TData = Awaited<ReturnType<typeof listSeoMetadata>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSeoMetadata>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listSeoMetadata>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListSeoMetadataQueryResult = NonNullable<Awaited<ReturnType<typeof listSeoMetadata>>>;
export type ListSeoMetadataQueryError = ErrorType<unknown>;
/**
 * @summary List all SEO metadata entries
 */
export declare function useListSeoMetadata<TData = Awaited<ReturnType<typeof listSeoMetadata>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSeoMetadata>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetSeoMetadataUrl: (page: string) => string;
/**
 * @summary Get SEO metadata for a page
 */
export declare const getSeoMetadata: (page: string, options?: RequestInit) => Promise<SeoMetadata>;
export declare const getGetSeoMetadataQueryKey: (page: string) => readonly [`/api/seo/${string}`];
export declare const getGetSeoMetadataQueryOptions: <TData = Awaited<ReturnType<typeof getSeoMetadata>>, TError = ErrorType<void>>(page: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSeoMetadata>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getSeoMetadata>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetSeoMetadataQueryResult = NonNullable<Awaited<ReturnType<typeof getSeoMetadata>>>;
export type GetSeoMetadataQueryError = ErrorType<void>;
/**
 * @summary Get SEO metadata for a page
 */
export declare function useGetSeoMetadata<TData = Awaited<ReturnType<typeof getSeoMetadata>>, TError = ErrorType<void>>(page: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSeoMetadata>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpsertSeoMetadataUrl: (page: string) => string;
/**
 * @summary Create or update SEO metadata for a page (admin)
 */
export declare const upsertSeoMetadata: (page: string, seoMetadataInput: SeoMetadataInput, options?: RequestInit) => Promise<SeoMetadata>;
export declare const getUpsertSeoMetadataMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof upsertSeoMetadata>>, TError, {
        page: string;
        data: BodyType<SeoMetadataInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof upsertSeoMetadata>>, TError, {
    page: string;
    data: BodyType<SeoMetadataInput>;
}, TContext>;
export type UpsertSeoMetadataMutationResult = NonNullable<Awaited<ReturnType<typeof upsertSeoMetadata>>>;
export type UpsertSeoMetadataMutationBody = BodyType<SeoMetadataInput>;
export type UpsertSeoMetadataMutationError = ErrorType<unknown>;
/**
* @summary Create or update SEO metadata for a page (admin)
*/
export declare const useUpsertSeoMetadata: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof upsertSeoMetadata>>, TError, {
        page: string;
        data: BodyType<SeoMetadataInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof upsertSeoMetadata>>, TError, {
    page: string;
    data: BodyType<SeoMetadataInput>;
}, TContext>;
export declare const getTrackEventUrl: () => string;
/**
 * @summary Track a page view or custom event
 */
export declare const trackEvent: (analyticsEventInput: AnalyticsEventInput, options?: RequestInit) => Promise<AnalyticsEvent>;
export declare const getTrackEventMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof trackEvent>>, TError, {
        data: BodyType<AnalyticsEventInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof trackEvent>>, TError, {
    data: BodyType<AnalyticsEventInput>;
}, TContext>;
export type TrackEventMutationResult = NonNullable<Awaited<ReturnType<typeof trackEvent>>>;
export type TrackEventMutationBody = BodyType<AnalyticsEventInput>;
export type TrackEventMutationError = ErrorType<unknown>;
/**
* @summary Track a page view or custom event
*/
export declare const useTrackEvent: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof trackEvent>>, TError, {
        data: BodyType<AnalyticsEventInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof trackEvent>>, TError, {
    data: BodyType<AnalyticsEventInput>;
}, TContext>;
export declare const getGetAnalyticsStatsUrl: (params?: GetAnalyticsStatsParams) => string;
/**
 * @summary Get analytics summary (admin)
 */
export declare const getAnalyticsStats: (params?: GetAnalyticsStatsParams, options?: RequestInit) => Promise<AnalyticsStats>;
export declare const getGetAnalyticsStatsQueryKey: (params?: GetAnalyticsStatsParams) => readonly ["/api/analytics/stats", ...GetAnalyticsStatsParams[]];
export declare const getGetAnalyticsStatsQueryOptions: <TData = Awaited<ReturnType<typeof getAnalyticsStats>>, TError = ErrorType<unknown>>(params?: GetAnalyticsStatsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAnalyticsStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getAnalyticsStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetAnalyticsStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getAnalyticsStats>>>;
export type GetAnalyticsStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get analytics summary (admin)
 */
export declare function useGetAnalyticsStats<TData = Awaited<ReturnType<typeof getAnalyticsStats>>, TError = ErrorType<unknown>>(params?: GetAnalyticsStatsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAnalyticsStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListBeatboxersUrl: (params?: ListBeatboxersParams) => string;
/**
 * @summary List beatboxer profiles
 */
export declare const listBeatboxers: (params?: ListBeatboxersParams, options?: RequestInit) => Promise<Beatboxer[]>;
export declare const getListBeatboxersQueryKey: (params?: ListBeatboxersParams) => readonly ["/api/beatboxers", ...ListBeatboxersParams[]];
export declare const getListBeatboxersQueryOptions: <TData = Awaited<ReturnType<typeof listBeatboxers>>, TError = ErrorType<unknown>>(params?: ListBeatboxersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBeatboxers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listBeatboxers>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListBeatboxersQueryResult = NonNullable<Awaited<ReturnType<typeof listBeatboxers>>>;
export type ListBeatboxersQueryError = ErrorType<unknown>;
/**
 * @summary List beatboxer profiles
 */
export declare function useListBeatboxers<TData = Awaited<ReturnType<typeof listBeatboxers>>, TError = ErrorType<unknown>>(params?: ListBeatboxersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBeatboxers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateBeatboxerUrl: () => string;
/**
 * @summary Create a beatboxer profile (admin)
 */
export declare const createBeatboxer: (beatboxerInput: BeatboxerInput, options?: RequestInit) => Promise<Beatboxer>;
export declare const getCreateBeatboxerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createBeatboxer>>, TError, {
        data: BodyType<BeatboxerInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createBeatboxer>>, TError, {
    data: BodyType<BeatboxerInput>;
}, TContext>;
export type CreateBeatboxerMutationResult = NonNullable<Awaited<ReturnType<typeof createBeatboxer>>>;
export type CreateBeatboxerMutationBody = BodyType<BeatboxerInput>;
export type CreateBeatboxerMutationError = ErrorType<unknown>;
/**
* @summary Create a beatboxer profile (admin)
*/
export declare const useCreateBeatboxer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createBeatboxer>>, TError, {
        data: BodyType<BeatboxerInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createBeatboxer>>, TError, {
    data: BodyType<BeatboxerInput>;
}, TContext>;
export declare const getGetBeatboxerUrl: (id: number) => string;
/**
 * @summary Get a beatboxer profile
 */
export declare const getBeatboxer: (id: number, options?: RequestInit) => Promise<Beatboxer>;
export declare const getGetBeatboxerQueryKey: (id: number) => readonly [`/api/beatboxers/${number}`];
export declare const getGetBeatboxerQueryOptions: <TData = Awaited<ReturnType<typeof getBeatboxer>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBeatboxer>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getBeatboxer>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetBeatboxerQueryResult = NonNullable<Awaited<ReturnType<typeof getBeatboxer>>>;
export type GetBeatboxerQueryError = ErrorType<void>;
/**
 * @summary Get a beatboxer profile
 */
export declare function useGetBeatboxer<TData = Awaited<ReturnType<typeof getBeatboxer>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBeatboxer>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateBeatboxerUrl: (id: number) => string;
/**
 * @summary Update a beatboxer profile (admin)
 */
export declare const updateBeatboxer: (id: number, beatboxerUpdate: BeatboxerUpdate, options?: RequestInit) => Promise<Beatboxer>;
export declare const getUpdateBeatboxerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateBeatboxer>>, TError, {
        id: number;
        data: BodyType<BeatboxerUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateBeatboxer>>, TError, {
    id: number;
    data: BodyType<BeatboxerUpdate>;
}, TContext>;
export type UpdateBeatboxerMutationResult = NonNullable<Awaited<ReturnType<typeof updateBeatboxer>>>;
export type UpdateBeatboxerMutationBody = BodyType<BeatboxerUpdate>;
export type UpdateBeatboxerMutationError = ErrorType<unknown>;
/**
* @summary Update a beatboxer profile (admin)
*/
export declare const useUpdateBeatboxer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateBeatboxer>>, TError, {
        id: number;
        data: BodyType<BeatboxerUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateBeatboxer>>, TError, {
    id: number;
    data: BodyType<BeatboxerUpdate>;
}, TContext>;
export declare const getDeleteBeatboxerUrl: (id: number) => string;
/**
 * @summary Delete a beatboxer profile (admin)
 */
export declare const deleteBeatboxer: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteBeatboxerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteBeatboxer>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteBeatboxer>>, TError, {
    id: number;
}, TContext>;
export type DeleteBeatboxerMutationResult = NonNullable<Awaited<ReturnType<typeof deleteBeatboxer>>>;
export type DeleteBeatboxerMutationError = ErrorType<unknown>;
/**
* @summary Delete a beatboxer profile (admin)
*/
export declare const useDeleteBeatboxer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteBeatboxer>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteBeatboxer>>, TError, {
    id: number;
}, TContext>;
export declare const getListReviewsUrl: () => string;
/**
 * @summary List approved reviews (public)
 */
export declare const listReviews: (options?: RequestInit) => Promise<Review[]>;
export declare const getListReviewsQueryKey: () => readonly ["/api/reviews"];
export declare const getListReviewsQueryOptions: <TData = Awaited<ReturnType<typeof listReviews>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listReviews>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listReviews>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListReviewsQueryResult = NonNullable<Awaited<ReturnType<typeof listReviews>>>;
export type ListReviewsQueryError = ErrorType<unknown>;
/**
 * @summary List approved reviews (public)
 */
export declare function useListReviews<TData = Awaited<ReturnType<typeof listReviews>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listReviews>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateReviewUrl: () => string;
/**
 * @summary Submit a review (public)
 */
export declare const createReview: (reviewInput: ReviewInput, options?: RequestInit) => Promise<Review>;
export declare const getCreateReviewMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createReview>>, TError, {
        data: BodyType<ReviewInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createReview>>, TError, {
    data: BodyType<ReviewInput>;
}, TContext>;
export type CreateReviewMutationResult = NonNullable<Awaited<ReturnType<typeof createReview>>>;
export type CreateReviewMutationBody = BodyType<ReviewInput>;
export type CreateReviewMutationError = ErrorType<unknown>;
/**
* @summary Submit a review (public)
*/
export declare const useCreateReview: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createReview>>, TError, {
        data: BodyType<ReviewInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createReview>>, TError, {
    data: BodyType<ReviewInput>;
}, TContext>;
export declare const getListPendingReviewsUrl: () => string;
/**
 * @summary List pending reviews (admin)
 */
export declare const listPendingReviews: (options?: RequestInit) => Promise<Review[]>;
export declare const getListPendingReviewsQueryKey: () => readonly ["/api/reviews/pending"];
export declare const getListPendingReviewsQueryOptions: <TData = Awaited<ReturnType<typeof listPendingReviews>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPendingReviews>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listPendingReviews>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListPendingReviewsQueryResult = NonNullable<Awaited<ReturnType<typeof listPendingReviews>>>;
export type ListPendingReviewsQueryError = ErrorType<unknown>;
/**
 * @summary List pending reviews (admin)
 */
export declare function useListPendingReviews<TData = Awaited<ReturnType<typeof listPendingReviews>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPendingReviews>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getApproveReviewUrl: (id: number) => string;
/**
 * @summary Approve a review (admin)
 */
export declare const approveReview: (id: number, options?: RequestInit) => Promise<Review>;
export declare const getApproveReviewMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof approveReview>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof approveReview>>, TError, {
    id: number;
}, TContext>;
export type ApproveReviewMutationResult = NonNullable<Awaited<ReturnType<typeof approveReview>>>;
export type ApproveReviewMutationError = ErrorType<void>;
/**
* @summary Approve a review (admin)
*/
export declare const useApproveReview: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof approveReview>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof approveReview>>, TError, {
    id: number;
}, TContext>;
export declare const getDeleteReviewUrl: (id: number) => string;
/**
 * @summary Delete a review (admin)
 */
export declare const deleteReview: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteReviewMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteReview>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteReview>>, TError, {
    id: number;
}, TContext>;
export type DeleteReviewMutationResult = NonNullable<Awaited<ReturnType<typeof deleteReview>>>;
export type DeleteReviewMutationError = ErrorType<unknown>;
/**
* @summary Delete a review (admin)
*/
export declare const useDeleteReview: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteReview>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteReview>>, TError, {
    id: number;
}, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map