import React, { useState, useEffect } from "react";
import { View, FlatList, TextInput, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { Search } from "lucide-react-native";
import PrayerItem from "./PrayerItem";
import { baserowApi, Prayer } from "../../services/baserowApi";

interface PrayerListProps {
  onPrayerSelect?: (id: string) => void;
}

const PrayerList = ({
  onPrayerSelect = (id) => console.log(`Prayer ${id} selected`),
}: PrayerListProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [prayers, setPrayers] = useState<Prayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  const fetchPrayers = async (page: number = 1) => {
    try {
      setLoading(true);
      setError(null);
      const response = await baserowApi.getPrayers(page, 6);
      setPrayers(response.results);
      setCurrentPage(page);
      setHasNext(response.next !== null);
      setHasPrevious(response.previous !== null);
      setTotalPages(Math.ceil(response.count / 6));
    } catch (err) {
      setError('Failed to load prayers. Please try again.');
      console.error('Error fetching prayers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrayers(1);
  }, []);

  const filteredPrayers = searchQuery.trim() === ""
    ? prayers
    : prayers.filter((prayer) =>
        prayer.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );

  const renderItem = ({ item }: { item: Prayer }) => (
    <PrayerItem
      id={item.id.toString()}
      name={item.name}
      onPress={() => onPrayerSelect(item.id.toString())}
    />
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      fetchPrayers(page);
    }
  };

  const renderPagination = () => {
    const pageNumbers = [];
    const maxVisiblePages = 3;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return (
      <View style={styles.paginationContainer}>
        {pageNumbers.map((pageNum) => (
          <TouchableOpacity
            key={pageNum}
            style={[
              styles.pageButton,
              currentPage === pageNum && styles.activePageButton
            ]}
            onPress={() => handlePageChange(pageNum)}
          >
            <Text style={[
              styles.pageButtonText,
              currentPage === pageNum && styles.activePageButtonText
            ]}>
              {pageNum}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#0ABAB5" />
        <Text style={styles.loadingText}>Loading prayers...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity 
          style={styles.retryButton}
          onPress={() => fetchPrayers(currentPage)}
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Search size={20} color="#0ABAB5" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search prayers..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      {/* Prayer List */}
      {filteredPrayers.length > 0 ? (
        <>
          <FlatList
            data={filteredPrayers}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
          
          {/* Pagination - only show when not searching */}
          {searchQuery.trim() === "" && totalPages > 1 && renderPagination()}
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            {searchQuery.trim() === "" ? "No prayers available" : "No prayers found"}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFEDF3",
    width: "100%",
    maxWidth: 390,
    alignSelf: "center",
  },
  centerContent: {
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 8,
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    height: 40,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  errorText: {
    fontSize: 16,
    color: "#ff4444",
    textAlign: "center",
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: "#0ABAB5",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  paginationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  pageButton: {
    backgroundColor: "white",
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#0ABAB5",
    minWidth: 40,
    alignItems: "center",
  },
  activePageButton: {
    backgroundColor: "#0ABAB5",
  },
  pageButtonText: {
    fontSize: 16,
    color: "#0ABAB5",
    fontWeight: "bold",
  },
  activePageButtonText: {
    color: "white",
  },
});

export default PrayerList;