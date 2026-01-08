import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { BASE_URL } from "../../config/settings";
import httpRequest from "../../utils/httpRequest";
import { objToParams } from "../../utils/func";

const initialState = {
    loading: false,
    error: null,
    interestGroups: [],
    allInterestGroups: { data: [] }, 
    allInterestGroupsLoading: false, 
    editInterestGroup: null,
    interestGroupParams: {
        page: 1,
        pageSize: 10,
        searchTerm: "",
    },
};

export const fetchInterestGroups = createAsyncThunk(
    "interestGroup/fetchInterestGroups",
    async (arg, { getState }) => {
        const params = getState()?.interestGroup?.interestGroupParams;
        const queryString = objToParams(params);
        return httpRequest(`${BASE_URL}/v2/InterestGroup/interest-Groups${queryString}`);
    }
);

export const fetchAllInterestGroups = createAsyncThunk(
    "interestGroup/fetchAllInterestGroups",
    async () => {
        let allGroups = [];
        let currentPage = 1;
        let hasMorePages = true;

        while (hasMorePages) {
            const params = { page: currentPage, pageSize: 100 };
            const queryString = objToParams(params);
            const response = await httpRequest(`${BASE_URL}/v2/InterestGroup/interest-Groups${queryString}`);
            
            allGroups = [...allGroups, ...(response.data || [])];
            
            hasMorePages = currentPage < response.totalPages;
            currentPage++;
        }

        return { data: allGroups };
    }
);

export const createInterestGroup = createAsyncThunk(
    "interestGroup/createInterestGroup",
    async (arg, { rejectWithValue }) => {
        try {
            const response = await httpRequest(
                `${BASE_URL}/v2/InterestGroup/create-interest-Group`,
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

export const updateInterestGroup = createAsyncThunk(
    "interestGroup/updateInterestGroup",
    async (arg, { rejectWithValue }) => {
        try {
            const response = await httpRequest(
                `${BASE_URL}/v2/InterestGroup/interest-Group/${arg?.id}/update`,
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

export const deleteInterestGroup = createAsyncThunk(
    "interestGroup/deleteInterestGroup",
    async (id, { rejectWithValue }) => {
        try {
            const response = await httpRequest(
                `${BASE_URL}/v2/InterestGroup/interest-Group/${id}/delete`,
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

export const uploadInterestGroups = createAsyncThunk(
    "interestGroup/uploadInterestGroups",
    async (formData, { rejectWithValue }) => {
        try {
            const response = await httpRequest(
                `${BASE_URL}/v2/InterestGroup/upload`,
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

const interestGroupSlice = createSlice({
    name: "interestGroup",
    initialState,
    reducers: {
        setEditInterestGroup: (state, { payload }) => {
            state.editInterestGroup = payload;
        },
        setUpdateInterestGroupPagination: (state, { payload }) => {
            state.interestGroupParams.page = payload;
            state.interestGroups = [];
        },
        setUpdateInterestGroupPageSize: (state, { payload }) => {
            state.interestGroupParams.pageSize = payload;
            state.interestGroups = [];
        },
        setInterestGroupSearchTerm: (state, { payload }) => {
            state.interestGroupParams.searchTerm = payload;
            state.interestGroupParams.page = 1;
            state.interestGroups = [];
        },
    },
    extraReducers: (builder) => {
        // Fetch interest groups (paginated)
        builder.addCase(fetchInterestGroups.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchInterestGroups.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.interestGroups = payload;
            state.error = null;
        });
        builder.addCase(fetchInterestGroups.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to fetch interest groups";
        });

        // New: Fetch all interest groups
        builder.addCase(fetchAllInterestGroups.pending, (state) => {
            state.allInterestGroupsLoading = true;
        });
        builder.addCase(fetchAllInterestGroups.fulfilled, (state, { payload }) => {
            state.allInterestGroupsLoading = false;
            state.allInterestGroups = payload;
            state.error = null;
        });
        builder.addCase(fetchAllInterestGroups.rejected, (state, { payload }) => {
            state.allInterestGroupsLoading = false;
            state.error = payload?.error?.description || "Failed to fetch all interest groups";
        });

        // Create interest group
        builder.addCase(createInterestGroup.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(createInterestGroup.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(createInterestGroup.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to create interest group";
        });

        // Update interest group
        builder.addCase(updateInterestGroup.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(updateInterestGroup.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(updateInterestGroup.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to update interest group";
        });

        // Delete interest group
        builder.addCase(deleteInterestGroup.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(deleteInterestGroup.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(deleteInterestGroup.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to delete interest group";
        });

        // Upload interest groups
        builder.addCase(uploadInterestGroups.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(uploadInterestGroups.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(uploadInterestGroups.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to upload interest groups";
        });
    },
});

export const {
    setEditInterestGroup,
    setUpdateInterestGroupPagination,
    setUpdateInterestGroupPageSize,
    setInterestGroupSearchTerm,
} = interestGroupSlice.actions;

export default interestGroupSlice.reducer;