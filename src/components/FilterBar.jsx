import React, { useState, useEffect } from 'react';
import { Input, Dropdown, Form, Button } from 'semantic-ui-react';

const FilterBar = ({ questions, onFilter }) => {
  const [titleFilter, setTitleFilter] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Extract unique tags from questions
  const tagOptions = React.useMemo(() => {
    const tags = questions
      .map(q => q.tags)
      .filter(tag => tag && tag.trim())
      .reduce((acc, tag) => {
        const normalizedTag = tag.trim().toLowerCase();
        if (!acc.includes(normalizedTag)) {
          acc.push(normalizedTag);
        }
        return acc;
      }, []);
    
    return [
      { key: '', text: 'All Tags', value: '' },
      ...tags.map(tag => ({ 
        key: tag, 
        text: tag.charAt(0).toUpperCase() + tag.slice(1), 
        value: tag 
      }))
    ];
  }, [questions]);

  const sortOptions = [
    { key: 'newest', text: 'Newest First', value: 'newest' },
    { key: 'oldest', text: 'Oldest First', value: 'oldest' },
    { key: 'title', text: 'Title A-Z', value: 'title' }
  ];

  // Apply filters whenever filter values change
  useEffect(() => {
    const filtered = questions.filter(question => {
      // Title filter
      if (titleFilter && !question.title.toLowerCase().includes(titleFilter.toLowerCase())) {
        return false;
      }

      // Tag filter
      if (tagFilter && (!question.tags || !question.tags.toLowerCase().includes(tagFilter.toLowerCase()))) {
        return false;
      }

      // Date filter (simple date range)
      if (dateFilter) {
        const questionDate = question.createdAt?.toDate ? question.createdAt.toDate() : new Date(question.createdAt);
        const filterDate = new Date(dateFilter);
        const dayInMs = 24 * 60 * 60 * 1000;
        
        if (Math.abs(questionDate - filterDate) > dayInMs) {
          return false;
        }
      }

      return true;
    });

    // Sort filtered results
    const sorted = [...filtered].sort((a, b) => {
      const aDate = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt);
      const bDate = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt);

      switch (sortBy) {
        case 'oldest':
          return aDate - bDate;
        case 'title':
          return a.title.localeCompare(b.title);
        case 'newest':
        default:
          return bDate - aDate;
      }
    });

    onFilter(sorted);
  }, [questions, titleFilter, tagFilter, dateFilter, sortBy, onFilter]);

  const clearFilters = () => {
    setTitleFilter('');
    setTagFilter('');
    setDateFilter('');
    setSortBy('newest');
  };

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f8f8f8', 
      marginBottom: '20px',
      borderRadius: '5px'
    }}>
      <h3>Filter Questions</h3>
      
      <Form>
        <Form.Group widths="equal">
          <Form.Field>
            <label>Search by Title</label>
            <Input
              placeholder="Enter keywords..."
              value={titleFilter}
              onChange={(e) => setTitleFilter(e.target.value)}
              icon="search"
            />
          </Form.Field>
          
          <Form.Field>
            <label>Filter by Tag</label>
            <Dropdown
              placeholder="Select a tag"
              fluid
              selection
              options={tagOptions}
              value={tagFilter}
              onChange={(e, { value }) => setTagFilter(value)}
            />
          </Form.Field>
          
          <Form.Field>
            <label>Filter by Date</label>
            <Input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </Form.Field>
          
          <Form.Field>
            <label>Sort by</label>
            <Dropdown
              fluid
              selection
              options={sortOptions}
              value={sortBy}
              onChange={(e, { value }) => setSortBy(value)}
            />
          </Form.Field>
        </Form.Group>
        
        <Button 
          type="button" 
          onClick={clearFilters}
          basic
        >
          Clear Filters
        </Button>
      </Form>
      
      {(titleFilter || tagFilter || dateFilter) && (
        <div style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
          Active filters: 
          {titleFilter && <span> Title: "{titleFilter}"</span>}
          {tagFilter && <span> Tag: "{tagFilter}"</span>}
          {dateFilter && <span> Date: {dateFilter}</span>}
        </div>
      )}
    </div>
  );
};

export default FilterBar;
