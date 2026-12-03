(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/api/favorites/check-favorite.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "checkFavorite",
    ()=>checkFavorite
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/api-client.ts [app-client] (ecmascript)");
;
function checkFavorite(movieId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].get(`favorites/${movieId}`).json();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/api/favorites/create-favorite.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createFavorite",
    ()=>createFavorite
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/api-client.ts [app-client] (ecmascript)");
;
function createFavorite(movieId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].post("favorites", {
        json: {
            movieId
        }
    }).json();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/api/favorites/delete-favorite.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "deleteFavorite",
    ()=>deleteFavorite
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/api-client.ts [app-client] (ecmascript)");
;
function deleteFavorite(movieId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].delete(`favorites/${movieId}`).json();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/api/movies/get-movie-detail.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getMovieDetail",
    ()=>getMovieDetail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$tmdb$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/tmdb-client.ts [app-client] (ecmascript)");
;
function getMovieDetail(movieId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$tmdb$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tmdbClient"].get(`movie/${movieId}`, {
        searchParams: {
            language: "ko-KR"
        }
    }).json();
}
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/api/ratings/create-rating.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createRating",
    ()=>createRating
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/api-client.ts [app-client] (ecmascript)");
;
function createRating(body) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].post("ratings", {
        json: body
    }).json();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/api/ratings/delete-rating.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "deleteRating",
    ()=>deleteRating
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/api-client.ts [app-client] (ecmascript)");
;
function deleteRating(ratingId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].delete(`ratings/${ratingId}`).json();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/api/ratings/get-ratings.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getRatings",
    ()=>getRatings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/api-client.ts [app-client] (ecmascript)");
;
function getRatings(memberId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].get(`members/${memberId}/ratings`).json();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/api/ratings/update-rating.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "updateRating",
    ()=>updateRating
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/api-client.ts [app-client] (ecmascript)");
;
function updateRating(ratingId, body) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].patch(`ratings/${ratingId}`, {
        json: body
    }).json();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/api/tmdb-client.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "tmdbClient",
    ()=>tmdbClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$ky$40$2$2e$1$2e$0$2f$node_modules$2f$ky$2f$distribution$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/ky@2.1.0/node_modules/ky/distribution/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/env.ts [app-client] (ecmascript)");
;
;
const tmdbClient = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$ky$40$2$2e$1$2e$0$2f$node_modules$2f$ky$2f$distribution$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].create({
    baseUrl: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["env"].tmdbApiBaseUrl}/`,
    headers: {
        Authorization: `Bearer ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["env"].tmdbAccessToken}`
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/movies/movie-detail-page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MovieDetailPage",
    ()=>MovieDetailPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_88f63ee4859b63be0fff53269bbd58c7/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_88f63ee4859b63be0fff53269bbd58c7/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_88f63ee4859b63be0fff53269bbd58c7/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_88f63ee4859b63be0fff53269bbd58c7/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-query@5.104_6afa05966891f185c1272c5d18878f00/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-query@5.104_6afa05966891f185c1272c5d18878f00/node_modules/@tanstack/react-query/build/modern/useMutation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-query@5.104_6afa05966891f185c1272c5d18878f00/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$movies$2f$get$2d$movie$2d$detail$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/movies/get-movie-detail.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$movies$2f$get$2d$movie$2d$detail$2d$error$2d$message$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/movies/get-movie-detail-error-message.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/cn.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/auth-store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$members$2f$my$2d$page$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/members/my-page.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$favorites$2f$check$2d$favorite$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/favorites/check-favorite.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$favorites$2f$create$2d$favorite$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/favorites/create-favorite.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$favorites$2f$delete$2d$favorite$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/favorites/delete-favorite.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$get$2d$ratings$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/ratings/get-ratings.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$create$2d$rating$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/ratings/create-rating.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$update$2d$rating$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/ratings/update-rating.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$delete$2d$rating$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/ratings/delete-rating.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function RatingForm({ movieId, rating, accessToken }) {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"])();
    const [score, setScore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(rating?.score ?? 0);
    const [comment, setComment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(rating?.comment ?? "");
    const saveMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: {
            "RatingForm.useMutation[saveMutation]": ()=>{
                const body = {
                    score,
                    comment: comment.trim() || null
                };
                if (rating) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$update$2d$rating$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateRating"])(rating.ratingId, body);
                }
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$create$2d$rating$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRating"])({
                    movieId,
                    ...body
                });
            }
        }["RatingForm.useMutation[saveMutation]"],
        onSuccess: {
            "RatingForm.useMutation[saveMutation]": async (response)=>{
                await queryClient.invalidateQueries({
                    queryKey: [
                        "ratings"
                    ]
                });
                alert(response.message);
            }
        }["RatingForm.useMutation[saveMutation]"],
        onError: {
            "RatingForm.useMutation[saveMutation]": ()=>{
                alert("평점 저장에 실패했어요.");
            }
        }["RatingForm.useMutation[saveMutation]"]
    });
    const deleteMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: {
            "RatingForm.useMutation[deleteMutation]": (ratingId)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$delete$2d$rating$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteRating"])(ratingId)
        }["RatingForm.useMutation[deleteMutation]"],
        onSuccess: {
            "RatingForm.useMutation[deleteMutation]": async (response)=>{
                await queryClient.invalidateQueries({
                    queryKey: [
                        "ratings"
                    ]
                });
                alert(response.message);
            }
        }["RatingForm.useMutation[deleteMutation]"],
        onError: {
            "RatingForm.useMutation[deleteMutation]": ()=>{
                alert("평점 삭제에 실패했어요.");
            }
        }["RatingForm.useMutation[deleteMutation]"]
    });
    const isPending = saveMutation.isPending || deleteMutation.isPending;
    const handleSave = ()=>{
        if (!accessToken) {
            alert("로그인이 필요해요.");
            router.push("/login");
            return;
        }
        if (score === 0 || isPending) return;
        saveMutation.mutate();
    };
    const handleDelete = ()=>{
        if (!rating || isPending) return;
        if (window.confirm("작성한 평점을 삭제하시겠어요?")) {
            deleteMutation.mutate(rating.ratingId);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-[4px]",
                children: Array.from({
                    length: 5
                }, (_, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": `${index + 1}점`,
                        "aria-pressed": score === index + 1,
                        disabled: isPending,
                        onClick: ()=>setScore(index + 1),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex h-[40px] w-[40px] items-center justify-center rounded-[8px] border text-[24px]", index < score ? "border-[#2563EB] bg-[#2563EB] text-white" : "border-[#E3E6EB] bg-white text-[#606774]"),
                        children: "★"
                    }, index, false, {
                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                        lineNumber: 101,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                className: "h-[102px] w-full resize-none rounded-[8px] border border-[#E3E6EB] bg-white px-[12px] py-[16px] font-['Pretendard'] text-[13px] font-normal leading-[19.5px] text-[#17191E] outline-none placeholder:text-[#969DA8] focus:border-[#2563EB]",
                placeholder: "영화를 보고 느낀 점을 남겨보세요.",
                maxLength: 500,
                value: comment,
                disabled: isPending,
                onChange: (event)=>setComment(event.target.value)
            }, void 0, false, {
                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                disabled: score === 0 || isPending,
                onClick: handleSave,
                className: "flex h-[42px] w-full items-center justify-center rounded-[8px] border border-[#17191E] bg-[#17191E] px-[16px] disabled:cursor-not-allowed disabled:opacity-40",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-['Pretendard'] text-[14px] font-extrabold leading-none text-white",
                    children: saveMutation.isPending ? "저장 중..." : rating ? "평점 수정" : "평점 저장"
                }, void 0, false, {
                    fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                    lineNumber: 135,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this),
            rating && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                disabled: isPending,
                onClick: handleDelete,
                className: "flex h-[42px] w-full items-center justify-center rounded-[8px] border border-[#EF4444] bg-white px-[16px] font-['Pretendard'] text-[14px] font-bold text-[#EF4444] disabled:opacity-40",
                children: deleteMutation.isPending ? "삭제 중..." : "평점 삭제"
            }, void 0, false, {
                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                lineNumber: 145,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
        lineNumber: 98,
        columnNumber: 5
    }, this);
}
_s(RatingForm, "1fjRymzJpf4FZXx5DFtBUnxb+14=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"]
    ];
});
_c = RatingForm;
function MovieDetailPage() {
    _s1();
    const { movieId } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"])();
    const storedAccessToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"])({
        "MovieDetailPage.useAuthStore[storedAccessToken]": (state)=>state.accessToken
    }["MovieDetailPage.useAuthStore[storedAccessToken]"]);
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MovieDetailPage.useEffect": ()=>{
            setMounted(true);
        }
    }["MovieDetailPage.useEffect"], []);
    const accessToken = mounted ? storedAccessToken : null;
    const parsedMovieId = Number(movieId);
    const isValidMovieId = Number.isInteger(parsedMovieId) && parsedMovieId > 0;
    const movieDetailQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "movies",
            "detail",
            parsedMovieId
        ],
        queryFn: {
            "MovieDetailPage.useQuery[movieDetailQuery]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$movies$2f$get$2d$movie$2d$detail$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getMovieDetail"])(parsedMovieId)
        }["MovieDetailPage.useQuery[movieDetailQuery]"],
        enabled: isValidMovieId
    });
    const favoriteQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "favorites",
            "detail",
            parsedMovieId
        ],
        queryFn: {
            "MovieDetailPage.useQuery[favoriteQuery]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$favorites$2f$check$2d$favorite$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["checkFavorite"])(parsedMovieId)
        }["MovieDetailPage.useQuery[favoriteQuery]"],
        enabled: Boolean(accessToken) && isValidMovieId,
        retry: false
    });
    const isBookmarked = Boolean(accessToken) && (favoriteQuery.data?.result.isFavorite ?? false);
    const bookmarkMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: {
            "MovieDetailPage.useMutation[bookmarkMutation]": (bookmarked)=>{
                if (bookmarked) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$favorites$2f$delete$2d$favorite$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteFavorite"])(parsedMovieId);
                }
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$favorites$2f$create$2d$favorite$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createFavorite"])(parsedMovieId);
            }
        }["MovieDetailPage.useMutation[bookmarkMutation]"],
        onSuccess: {
            "MovieDetailPage.useMutation[bookmarkMutation]": async ()=>{
                await queryClient.invalidateQueries({
                    queryKey: [
                        "favorites"
                    ]
                });
            }
        }["MovieDetailPage.useMutation[bookmarkMutation]"],
        onError: {
            "MovieDetailPage.useMutation[bookmarkMutation]": ()=>{
                alert("즐겨찾기 변경에 실패했어요.");
            }
        }["MovieDetailPage.useMutation[bookmarkMutation]"]
    });
    const handleBookmark = ()=>{
        if (!mounted) return;
        if (!accessToken) {
            alert("로그인이 필요해요.");
            router.push("/login");
            return;
        }
        if (!favoriteQuery.isSuccess || bookmarkMutation.isPending) {
            return;
        }
        bookmarkMutation.mutate(isBookmarked);
    };
    const meQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "members",
            "me"
        ],
        queryFn: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$members$2f$my$2d$page$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getMyInfo"],
        enabled: Boolean(accessToken),
        staleTime: 5 * 60 * 1000,
        retry: false
    });
    const memberId = accessToken ? meQuery.data?.result?.memberId : undefined;
    const ratingsQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "ratings",
            memberId
        ],
        queryFn: {
            "MovieDetailPage.useQuery[ratingsQuery]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$get$2d$ratings$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRatings"])(memberId)
        }["MovieDetailPage.useQuery[ratingsQuery]"],
        enabled: Boolean(accessToken && memberId) && isValidMovieId,
        retry: false
    });
    const myRating = accessToken ? ratingsQuery.data?.find((rating)=>rating.movieId === parsedMovieId) : undefined;
    if (!isValidMovieId) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            children: "올바르지 않은 영화 번호예요."
        }, void 0, false, {
            fileName: "[project]/src/features/movies/movie-detail-page.tsx",
            lineNumber: 247,
            columnNumber: 12
        }, this);
    }
    if (movieDetailQuery.isPending) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            children: "영화 정보를 불러오는 중이에요."
        }, void 0, false, {
            fileName: "[project]/src/features/movies/movie-detail-page.tsx",
            lineNumber: 251,
            columnNumber: 12
        }, this);
    }
    if (movieDetailQuery.isError) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$movies$2f$get$2d$movie$2d$detail$2d$error$2d$message$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getMovieDetailErrorMessage"])(movieDetailQuery.error)
        }, void 0, false, {
            fileName: "[project]/src/features/movies/movie-detail-page.tsx",
            lineNumber: 255,
            columnNumber: 12
        }, this);
    }
    const movie = movieDetailQuery.data;
    const genres = movie.genres.map((genre)=>genre.name).join(" · ");
    const runtime = movie.runtime === null ? "상영 시간 정보가 없어요." : `${Math.floor(movie.runtime / 60)}시간 ${movie.runtime % 60}분`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-[calc(100vh-148px)] w-full bg-[#F6F7F9]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative h-[300px] w-full overflow-hidden bg-[#17191E] md:h-[360px]",
                children: [
                    movie.backdrop_path && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "absolute inset-0 h-full w-full object-cover",
                        src: `https://image.tmdb.org/t/p/original${movie.backdrop_path}`,
                        alt: "",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                        lineNumber: 270,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20"
                    }, void 0, false, {
                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                        lineNumber: 278,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-5 py-[24px] text-white sm:px-8 lg:px-[80px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: "flex h-[24px] w-fit items-center gap-[4px] text-white no-underline",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        className: "h-[24px] w-[24px] brightness-0 invert",
                                        src: "/icons/chevron-left.svg",
                                        alt: ""
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                        lineNumber: 285,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-['Pretendard'] text-[13px] font-bold leading-[16px]",
                                        children: "영화 목록"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                        lineNumber: 291,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                lineNumber: 281,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex w-full max-w-[800px] flex-col gap-[8px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "m-0 break-words font-['Pretendard'] text-[32px] font-bold leading-tight tracking-[-1.5px] md:text-[46px] md:tracking-[-2.3px]",
                                        children: movie.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                        lineNumber: 297,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "m-0 font-['Pretendard'] text-[14px] font-normal leading-[17px]",
                                        children: movie.original_title
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                        lineNumber: 301,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center gap-[8px] font-['Pretendard'] text-[13px] font-bold leading-[16px]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: movie.release_date
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                                lineNumber: 306,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: genres
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                                lineNumber: 307,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: runtime
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                                lineNumber: 308,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                        lineNumber: 305,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                lineNumber: 296,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                        lineNumber: 280,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                lineNumber: 268,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex w-full max-w-[1440px] flex-col gap-[32px] px-5 py-[24px] sm:px-8 lg:flex-row lg:px-[80px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-[200px] shrink-0",
                        children: movie.poster_path ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            className: "h-[286px] w-[200px] rounded-[10px] object-cover shadow-[0_12px_30px_0_rgba(12,15,20,0.12)]",
                            src: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                            alt: `${movie.title} 포스터`
                        }, void 0, false, {
                            fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                            lineNumber: 317,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex h-[286px] w-[200px] items-center justify-center rounded-[10px] bg-[#E3E6EB] text-[#606774]",
                            children: "포스터 없음"
                        }, void 0, false, {
                            fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                            lineNumber: 323,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                        lineNumber: 315,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex min-w-0 flex-1 flex-col gap-[12px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "m-0 break-words font-['Pretendard'] text-[21px] font-bold leading-tight tracking-[-0.63px] text-[#17191E]",
                                children: movie.tagline
                            }, void 0, false, {
                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                lineNumber: 330,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "m-0 font-['Pretendard'] text-[14px] font-normal leading-[24px] text-[#606774]",
                                children: movie.overview
                            }, void 0, false, {
                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                lineNumber: 334,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex h-[42px] w-[107px] shrink-0 items-center justify-center gap-[8px] rounded-[8px] border px-[16px] disabled:opacity-40", isBookmarked ? "border-[#2563EB] bg-[#2563EB]" : "border-[#17191E] bg-[#17191E]"),
                                "aria-pressed": isBookmarked,
                                disabled: !mounted || bookmarkMutation.isPending || Boolean(accessToken) && !favoriteQuery.isSuccess,
                                onClick: handleBookmark,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        className: "h-[16px] w-[16px] brightness-0 invert",
                                        src: isBookmarked ? "/icons/bookmark.svg" : "/icons/bookmark-outline.svg",
                                        alt: ""
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                        lineNumber: 354,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "whitespace-nowrap font-['Pretendard'] text-[14px] font-extrabold leading-none text-white",
                                        children: "즐겨찾기"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                        lineNumber: 364,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                lineNumber: 338,
                                columnNumber: 11
                            }, this),
                            accessToken && favoriteQuery.isError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[13px] text-red-500",
                                children: "즐겨찾기 정보를 불러오지 못했어요."
                            }, void 0, false, {
                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                lineNumber: 370,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                        lineNumber: 329,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex w-full flex-col gap-[8px] border-t border-[#E3E6EB] pt-6 lg:w-[360px] lg:shrink-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-[30px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "m-0 font-['Pretendard'] text-[21px] font-bold leading-[25px] tracking-[-0.63px] text-[#17191E]",
                                children: "내 평점"
                            }, void 0, false, {
                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                lineNumber: 377,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "m-0 font-['Pretendard'] text-[12px] font-normal leading-[14px] text-[#969DA8]",
                                children: "별점은 필수, 후기는 선택이에요."
                            }, void 0, false, {
                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                lineNumber: 381,
                                columnNumber: 11
                            }, this),
                            !mounted || accessToken && (meQuery.isPending || Boolean(memberId) && ratingsQuery.isPending) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[13px] text-[#606774]",
                                children: "평점 정보를 불러오는 중이에요."
                            }, void 0, false, {
                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                lineNumber: 389,
                                columnNumber: 13
                            }, this) : accessToken && (meQuery.isError || !memberId || ratingsQuery.isError) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[13px] text-red-500",
                                children: "평점 정보를 불러오지 못했어요."
                            }, void 0, false, {
                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                lineNumber: 394,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RatingForm, {
                                movieId: parsedMovieId,
                                rating: myRating,
                                accessToken: accessToken
                            }, JSON.stringify([
                                parsedMovieId,
                                myRating?.ratingId,
                                myRating?.score,
                                myRating?.comment
                            ]), false, {
                                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                                lineNumber: 398,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                        lineNumber: 376,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/movies/movie-detail-page.tsx",
                lineNumber: 314,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/movies/movie-detail-page.tsx",
        lineNumber: 267,
        columnNumber: 5
    }, this);
}
_s1(MovieDetailPage, "/CmAF0mzurDlsrEyPI+X2v10RoU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_88f63ee4859b63be0fff53269bbd58c7$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$104_6afa05966891f185c1272c5d18878f00$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"]
    ];
});
_c1 = MovieDetailPage;
var _c, _c1;
__turbopack_context__.k.register(_c, "RatingForm");
__turbopack_context__.k.register(_c1, "MovieDetailPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/utils/cn.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tailwind$2d$merge$40$3$2e$7$2e$0$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tailwind-merge@3.7.0/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tailwind$2d$merge$40$3$2e$7$2e$0$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/utils/movies/get-movie-detail-error-message.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getMovieDetailErrorMessage",
    ()=>getMovieDetailErrorMessage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$ky$40$2$2e$1$2e$0$2f$node_modules$2f$ky$2f$distribution$2f$utils$2f$type$2d$guards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/ky@2.1.0/node_modules/ky/distribution/utils/type-guards.js [app-client] (ecmascript)");
;
function getMovieDetailErrorMessage(error) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$ky$40$2$2e$1$2e$0$2f$node_modules$2f$ky$2f$distribution$2f$utils$2f$type$2d$guards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isHTTPError"])(error) && error.response.status === 404) {
        return "영화를 찾을 수 없어요.";
    }
    return "영화 정보를 불러오지 못했어요.";
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_10zf4zzfzt60r._.js.map