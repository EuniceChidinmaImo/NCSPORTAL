import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { BASE_URL } from "../../config/settings";
import httpRequest from "../../utils/httpRequest";
import { objToParams } from "../../utils/func";

const initialState = {
    loading: false,
    error: null,
    chapters: [],
    allChapters: { data: [] }, 
    allChaptersLoading: false,
    editChapter: null,
    chapterParams: {
        page: 1,
        pageSize: 10,
        searchTerm: "",
    },
};

export const fetchChapters = createAsyncThunk(
    "chapter/fetchChapters",
    async (arg, { getState }) => {
        const params = getState()?.chapter?.chapterParams;
        const queryString = objToParams(params);
        return httpRequest(`${BASE_URL}/v2/Chapter/chapters${queryString}`);
    }
);


export const fetchAllChapters = createAsyncThunk(
    "chapter/fetchAllChapters",
    async () => {
        let allChapters = [];
        let currentPage = 1;
        let hasMorePages = true;

        while (hasMorePages) {
            const params = { page: currentPage, pageSize: 100 };
            const queryString = objToParams(params);
            const response = await httpRequest(`${BASE_URL}/v2/Chapter/chapters${queryString}`);
            
            allChapters = [...allChapters, ...(response.data || [])];
            
            hasMorePages = currentPage < response.totalPages;
            currentPage++;
        }

        return { data: allChapters };
    }
);

export const createChapter = createAsyncThunk(
    "chapter/createChapter",
    async (arg, { rejectWithValue }) => {
        try {
            const response = await httpRequest(
                `${BASE_URL}/v2/Chapter/create-chapter`,
                "post",
                arg
            );
            if (response?.response?.data) {
                throw response;
            }
            return response;
        } catch (error) {
            return rejectWithValue(error?.response?.data);
        }
    }
);

export const updateChapter = createAsyncThunk(
    "chapter/updateChapter",
    async (arg, { rejectWithValue }) => {
        try {
            const response = await httpRequest(
                `${BASE_URL}/v2/Chapter/chapter/${arg?.id}/update`,
                "post",
                arg
            );
            if (response?.response?.data) {
                throw response;
            }
            return response;
        } catch (error) {
            return rejectWithValue(error?.response?.data);
        }
    }
);

export const deleteChapter = createAsyncThunk(
    "chapter/deleteChapter",
    async (id, { rejectWithValue }) => {
        try {
            const response = await httpRequest(
                `${BASE_URL}/v2/Chapter/chapter/${id}/delete`,
                "post"
            );
            if (response?.response?.data) {
                throw response;
            }
            return response;
        } catch (error) {
            return rejectWithValue(error?.response?.data);
        }
    }
);

export const uploadChapters = createAsyncThunk(
    "chapter/uploadChapters",
    async (formData, { rejectWithValue }) => {
        try {
            const response = await httpRequest(
                `${BASE_URL}/v2/Chapter/upload-chapters`,
                "post",
                formData,
                null,
                "multipart/form-data"
            );
            if (response?.response?.data) {
                throw response;
            }
            return response;
        } catch (error) {
            return rejectWithValue(error?.response?.data);
        }
    }
);

const chapterSlice = createSlice({
    name: "chapter",
    initialState,
    reducers: {
        setEditChapter: (state, { payload }) => {
            state.editChapter = payload;
        },
        setUpdateChapterPagination: (state, { payload }) => {
            state.chapterParams.page = payload;
            state.chapters = [];
        },
        setUpdateChapterPageSize: (state, { payload }) => {
            state.chapterParams.pageSize = payload;
            state.chapters = [];
        },
        setChapterSearchTerm: (state, { payload }) => {
            state.chapterParams.searchTerm = payload;
            state.chapterParams.page = 1;
            state.chapters = [];
        },
    },
    extraReducers: (builder) => {
        // Fetch chapters (paginated)
        builder.addCase(fetchChapters.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchChapters.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.chapters = payload;
            state.error = null;
        });
        builder.addCase(fetchChapters.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to fetch chapters";
        });

        // New: Fetch all chapters
        builder.addCase(fetchAllChapters.pending, (state) => {
            state.allChaptersLoading = true;
        });
        builder.addCase(fetchAllChapters.fulfilled, (state, { payload }) => {
            state.allChaptersLoading = false;
            state.allChapters = payload;
            state.error = null;
        });
        builder.addCase(fetchAllChapters.rejected, (state, { payload }) => {
            state.allChaptersLoading = false;
            state.error = payload?.error?.description || "Failed to fetch all chapters";
        });

        // Create chapter
        builder.addCase(createChapter.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(createChapter.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(createChapter.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to create chapter";
        });

        // Update chapter
        builder.addCase(updateChapter.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(updateChapter.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(updateChapter.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to update chapter";
        });

        // Delete chapter
        builder.addCase(deleteChapter.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(deleteChapter.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(deleteChapter.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to delete chapter";
        });

        // Upload chapters
        builder.addCase(uploadChapters.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(uploadChapters.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(uploadChapters.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to upload chapters";
        });
    },
});

export const {
    setEditChapter,
    setUpdateChapterPagination,
    setUpdateChapterPageSize,
    setChapterSearchTerm,
} = chapterSlice.actions;

export default chapterSlice.reducer;