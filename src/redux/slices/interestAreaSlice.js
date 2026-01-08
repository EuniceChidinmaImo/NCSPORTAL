import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { BASE_URL } from "../../config/settings";
import httpRequest from "../../utils/httpRequest";
import { objToParams } from "../../utils/func";

const initialState = {
    loading: false,
    error: null,
    interestAreas: [],
    allInterestAreas: { data: [] }, 
    allInterestAreasLoading: false,
    editInterestArea: null,
    interestAreaParams: {
        page: 1,
        pageSize: 10,
        searchTerm: "",
    },
};

export const fetchInterestAreas = createAsyncThunk(
    "interestArea/fetchInterestAreas",
    async (arg, { getState }) => {
        const params = getState()?.interestArea?.interestAreaParams;
        const queryString = objToParams(params);
        return httpRequest(`${BASE_URL}/v2/InterestArea/interest-areas${queryString}`);
    }
);

export const fetchAllInterestAreas = createAsyncThunk(
    "interestArea/fetchAllInterestAreas",
    async () => {
        let allAreas = [];
        let currentPage = 1;
        let hasMorePages = true;

        while (hasMorePages) {
            const params = { page: currentPage, pageSize: 100 };
            const queryString = objToParams(params);
            const response = await httpRequest(`${BASE_URL}/v2/InterestArea/interest-areas${queryString}`);
            
            allAreas = [...allAreas, ...(response.data || [])];
            
            hasMorePages = currentPage < response.totalPages;
            currentPage++;
        }

        return { data: allAreas };
    }
);

export const createInterestArea = createAsyncThunk(
    "interestArea/createInterestArea",
    async (arg, { rejectWithValue }) => {
        try {
            const response = await httpRequest(
                `${BASE_URL}/v2/InterestArea/create-interest-area`,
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

export const updateInterestArea = createAsyncThunk(
    "interestArea/updateInterestArea",
    async (arg, { rejectWithValue }) => {
        try {
            const response = await httpRequest(
                `${BASE_URL}/v2/InterestArea/interest-area/${arg?.id}/update`,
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

export const deleteInterestArea = createAsyncThunk(
    "interestArea/deleteInterestArea",
    async (id, { rejectWithValue }) => {
        try {
            const response = await httpRequest(
                `${BASE_URL}/v2/InterestArea/interest-area/${id}/delete`,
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

export const uploadInterestAreas = createAsyncThunk(
    "interestArea/uploadInterestAreas",
    async (formData, { rejectWithValue }) => {
        try {
            const response = await httpRequest(
                `${BASE_URL}/v2/InterestArea/upload`,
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

const interestAreaSlice = createSlice({
    name: "interestArea",
    initialState,
    reducers: {
        setEditInterestArea: (state, { payload }) => {
            state.editInterestArea = payload;
        },
        setUpdateInterestAreaPagination: (state, { payload }) => {
            state.interestAreaParams.page = payload;
            state.interestAreas = [];
        },
        setUpdateInterestAreaPageSize: (state, { payload }) => {
            state.interestAreaParams.pageSize = payload;
            state.interestAreas = [];
        },
        setInterestAreaSearchTerm: (state, { payload }) => {
            state.interestAreaParams.searchTerm = payload;
            state.interestAreaParams.page = 1;
            state.interestAreas = [];
        },
    },
    extraReducers: (builder) => {
        // Fetch interest areas (paginated)
        builder.addCase(fetchInterestAreas.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchInterestAreas.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.interestAreas = payload;
            state.error = null;
        });
        builder.addCase(fetchInterestAreas.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to fetch interest areas";
        });

        // New: Fetch all interest areas
        builder.addCase(fetchAllInterestAreas.pending, (state) => {
            state.allInterestAreasLoading = true;
        });
        builder.addCase(fetchAllInterestAreas.fulfilled, (state, { payload }) => {
            state.allInterestAreasLoading = false;
            state.allInterestAreas = payload;
            state.error = null;
        });
        builder.addCase(fetchAllInterestAreas.rejected, (state, { payload }) => {
            state.allInterestAreasLoading = false;
            state.error = payload?.error?.description || "Failed to fetch all interest areas";
        });

        // Create interest area
        builder.addCase(createInterestArea.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(createInterestArea.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(createInterestArea.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to create interest area";
        });

        // Update interest area
        builder.addCase(updateInterestArea.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(updateInterestArea.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(updateInterestArea.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to update interest area";
        });

        // Delete interest area
        builder.addCase(deleteInterestArea.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(deleteInterestArea.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(deleteInterestArea.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to delete interest area";
        });

        // Upload interest areas
        builder.addCase(uploadInterestAreas.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(uploadInterestAreas.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(uploadInterestAreas.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to upload interest areas";
        });
    },
});

export const {
    setEditInterestArea,
    setUpdateInterestAreaPagination,
    setUpdateInterestAreaPageSize,
    setInterestAreaSearchTerm,
} = interestAreaSlice.actions;

export default interestAreaSlice.reducer;