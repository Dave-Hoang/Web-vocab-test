// Vocabulary data
const defaultVocabulary = [
    {
        word: "hello",
        pronunciation: "/həˈloʊ/",
        meaning: "xin chào",
        partOfSpeech: "interjection",
        example: "Hello, how are you today? - Xin chào, hôm nay bạn thế nào?",
        learned: false,
        id: 1
    },
    {
        word: "beautiful",
        pronunciation: "/ˈbjuːtɪfəl/",
        meaning: "đẹp, xinh đẹp",
        partOfSpeech: "adjective",
        example: "She is a beautiful woman. - Cô ấy là một người phụ nữ xinh đẹp.",
        learned: false,
        id: 2
    },
    {
        word: "knowledge",
        pronunciation: "/ˈnɑːlɪdʒ/",
        meaning: "kiến thức",
        partOfSpeech: "noun",
        example: "Knowledge is power. - Kiến thức là sức mạnh.",
        learned: false,
        id: 3
    },
    {
        word: "computer",
        pronunciation: "/kəmˈpjuːtər/",
        meaning: "máy tính",
        partOfSpeech: "noun",
        example: "I use my computer every day. - Tôi sử dụng máy tính mỗi ngày.",
        learned: false,
        id: 4
    },
    {
        word: "important",
        pronunciation: "/ɪmˈpɔːrtənt/",
        meaning: "quan trọng",
        partOfSpeech: "adjective",
        example: "Education is very important. - Giáo dục rất quan trọng.",
        learned: false,
        id: 5
    },
    {
        word: "language",
        pronunciation: "/ˈlæŋɡwɪdʒ/",
        meaning: "ngôn ngữ",
        partOfSpeech: "noun",
        example: "English is an international language. - Tiếng Anh là ngôn ngữ quốc tế.",
        learned: false,
        id: 6
    },
    {
        word: "journey",
        pronunciation: "/ˈdʒɜːrni/",
        meaning: "cuộc hành trình",
        partOfSpeech: "noun",
        example: "Learning is a lifelong journey. - Học tập là một cuộc hành trình suốt đời.",
        learned: false,
        id: 7
    },
    {
        word: "fantastic",
        pronunciation: "/fænˈtæstɪk/",
        meaning: "tuyệt vời, tuyệt diệu",
        partOfSpeech: "adjective",
        example: "That's a fantastic idea! - Đó là một ý tưởng tuyệt vời!",
        learned: false,
        id: 8
    },
    {
        word: "opportunity",
        pronunciation: "/ˌɑːpərˈtuːnəti/",
        meaning: "cơ hội",
        partOfSpeech: "noun",
        example: "This is a great opportunity for you. - Đây là một cơ hội tuyệt vời cho bạn.",
        learned: false,
        id: 9
    },
    {
        word: "success",
        pronunciation: "/səkˈses/",
        meaning: "thành công",
        partOfSpeech: "noun",
        example: "Hard work leads to success. - Làm việc chăm chỉ dẫn đến thành công.",
        learned: false,
        id: 10
    }
];

// Enhanced English-Vietnamese dictionary for academic accuracy
const basicDictionary = {
    // Core academic terms
    'temporary': 'tạm thời',
    'permanent': 'vĩnh viễn',
    'classification': 'sự phân loại',
    'analysis': 'phân tích',
    'synthesis': 'tổng hợp',
    'hypothesis': 'giả thuyết',
    'methodology': 'phương pháp luận',
    'theory': 'lý thuyết',
    'practice': 'thực hành',
    'principle': 'nguyên tắc',
    'concept': 'khái niệm',
    'definition': 'định nghĩa',
    'explanation': 'giải thích',
    'description': 'mô tả',
    'observation': 'quan sát',
    'experiment': 'thí nghiệm',
    'research': 'nghiên cứu',
    'study': 'nghiên cứu',
    'investigation': 'điều tra',
    'examination': 'kiểm tra',
    'evaluation': 'đánh giá',
    'assessment': 'đánh giá',
    'measurement': 'đo lường',
    'calculation': 'tính toán',
    'comparison': 'so sánh',
    'contrast': 'đối chiếu',
    'similarity': 'tương đồng',
    'difference': 'khác biệt',
    'relationship': 'mối quan hệ',
    'connection': 'kết nối',
    'correlation': 'tương quan',
    'causation': 'nhân quả',
    'effect': 'tác động',
    'influence': 'ảnh hưởng',
    'impact': 'tác động',
    'consequence': 'hậu quả',
    'result': 'kết quả',
    'outcome': 'kết quả',
    'conclusion': 'kết luận',
    'summary': 'tóm tắt',
    'abstract': 'tóm tắt',
    'introduction': 'giới thiệu',
    'background': 'bối cảnh',
    'context': 'bối cảnh',
    'purpose': 'mục đích',
    'objective': 'mục tiêu',
    'goal': 'mục tiêu',
    'aim': 'mục đích',
    'scope': 'phạm vi',
    'limitation': 'hạn chế',
    'advantage': 'lợi thế',
    'disadvantage': 'bất lợi',
    'benefit': 'lợi ích',
    'problem': 'vấn đề',
    'issue': 'vấn đề',
    'challenge': 'thách thức',
    'solution': 'giải pháp',
    'approach': 'phương pháp',
    'method': 'phương pháp',
    'technique': 'kỹ thuật',
    'procedure': 'quy trình',
    'process': 'quá trình',
    'step': 'bước',
    'stage': 'giai đoạn',
    'phase': 'giai đoạn',
    'level': 'mức độ',
    'degree': 'mức độ',
    'extent': 'mức độ',
    'amount': 'số lượng',
    'quantity': 'số lượng',
    'quality': 'chất lượng',
    'characteristic': 'đặc điểm',
    'feature': 'tính năng',
    'property': 'tính chất',
    'attribute': 'thuộc tính',
    'element': 'yếu tố',
    'component': 'thành phần',
    'factor': 'yếu tố',
    'variable': 'biến số',
    'parameter': 'tham số',
    'criterion': 'tiêu chí',
    'standard': 'tiêu chuẩn',
    'requirement': 'yêu cầu',
    'condition': 'điều kiện',
    'situation': 'tình huống',
    'circumstance': 'hoàn cảnh',
    'environment': 'môi trường',
    'system': 'hệ thống',
    'structure': 'cấu trúc',
    'organization': 'tổ chức',
    'pattern': 'mô hình',
    'model': 'mô hình',
    'framework': 'khung',
    'format': 'định dạng',
    'style': 'phong cách',
    'type': 'loại',
    'kind': 'loại',
    'category': 'danh mục',
    'group': 'nhóm',
    'class': 'lớp',
    'series': 'chuỗi',
    'sequence': 'dãy',
    'order': 'thứ tự',
    'arrangement': 'sắp xếp',
    'position': 'vị trí',
    'location': 'vị trí',
    'place': 'nơi',
    'area': 'khu vực',
    'region': 'vùng',
    'zone': 'khu vực',
    'space': 'không gian',
    'time': 'thời gian',
    'period': 'thời kỳ',
    'duration': 'thời lượng',
    'frequency': 'tần suất',
    'rate': 'tỷ lệ',
    'speed': 'tốc độ',
    'velocity': 'vận tốc',
    'acceleration': 'gia tốc',
    'direction': 'hướng',
    'movement': 'chuyển động',
    'motion': 'chuyển động',
    'action': 'hành động',
    'activity': 'hoạt động',
    'operation': 'hoạt động',
    'function': 'chức năng',
    'role': 'vai trò',
    'responsibility': 'trách nhiệm',
    'duty': 'nhiệm vụ',
    'task': 'nhiệm vụ',
    'job': 'công việc',
    'work': 'công việc',
    'effort': 'nỗ lực',
    'attempt': 'nỗ lực',
    'try': 'cố gắng',
    'success': 'thành công',
    'failure': 'thất bại',
    'error': 'lỗi',
    'mistake': 'sai lầm',
    'correction': 'sửa chữa',
    'improvement': 'cải thiện',
    'development': 'phát triển',
    'progress': 'tiến bộ',
    'advancement': 'tiến bộ',
    'growth': 'tăng trưởng',
    'increase': 'tăng',
    'decrease': 'giảm',
    'reduction': 'giảm',
    'change': 'thay đổi',
    'modification': 'sửa đổi',
    'adjustment': 'điều chỉnh',
    'adaptation': 'thích ứng',
    'evolution': 'tiến hóa',
    'transformation': 'biến đổi',
    'conversion': 'chuyển đổi',
    'translation': 'dịch thuật',
    'interpretation': 'giải thích',
    'understanding': 'hiểu biết',
    'knowledge': 'kiến thức',
    'information': 'thông tin',
    'data': 'dữ liệu',
    'fact': 'sự thật',
    'truth': 'chân lý',
    'reality': 'thực tế',
    'evidence': 'bằng chứng',
    'proof': 'chứng minh',
    'support': 'hỗ trợ',
    'confirmation': 'xác nhận',
    'verification': 'xác minh',
    'validation': 'thẩm định',
    'approval': 'phê duyệt',
    'acceptance': 'chấp nhận',
    'rejection': 'từ chối',
    'denial': 'phủ nhận',
    'refusal': 'từ chối',
    'opposition': 'phản đối',
    'resistance': 'kháng cự',
    'conflict': 'xung đột',
    'agreement': 'thỏa thuận',
    'cooperation': 'hợp tác',
    'collaboration': 'cộng tác',
    'partnership': 'đối tác',
    'alliance': 'liên minh',
    'union': 'liên hiệp',
    'association': 'hiệp hội',
    'society': 'xã hội',
    'community': 'cộng đồng',
    'public': 'công chúng',
    'private': 'riêng tư',
    'personal': 'cá nhân',
    'individual': 'cá nhân',
    'collective': 'tập thể',
    'common': 'chung',
    'shared': 'chia sẻ',
    'mutual': 'lẫn nhau',
    'reciprocal': 'tương hỗ',
    'interactive': 'tương tác',
    'communication': 'giao tiếp',
    'dialogue': 'đối thoại',
    'discussion': 'thảo luận',
    'conversation': 'cuộc trò chuyện',
    'debate': 'tranh luận',
    'argument': 'lập luận',
    'opinion': 'ý kiến',
    'view': 'quan điểm',
    'perspective': 'góc nhìn',
    'attitude': 'thái độ',
    'behavior': 'hành vi',
    'conduct': 'hành vi',
    'manner': 'cách thức',
    'way': 'cách',
    'means': 'phương tiện',
    'tool': 'công cụ',
    'instrument': 'dụng cụ',
    'device': 'thiết bị',
    'equipment': 'thiết bị',
    'machine': 'máy',
    'technology': 'công nghệ',
    'innovation': 'đổi mới',
    'invention': 'phát minh',
    'discovery': 'khám phá',
    'finding': 'phát hiện',
    'achievement': 'thành tựu',
    'accomplishment': 'thành tựu',
    'performance': 'hiệu suất',
    'efficiency': 'hiệu quả',
    'effectiveness': 'tính hiệu quả',
    'productivity': 'năng suất',
    'capacity': 'năng lực',
    'ability': 'khả năng',
    'skill': 'kỹ năng',
    'talent': 'tài năng',
    'expertise': 'chuyên môn',
    'experience': 'kinh nghiệm',
    'training': 'đào tạo',
    'education': 'giáo dục',
    'learning': 'học tập',
    'teaching': 'giảng dạy',
    'instruction': 'hướng dẫn',
    'guidance': 'chỉ đạo',
    'advice': 'lời khuyên',
    'suggestion': 'gợi ý',
    'recommendation': 'khuyến nghị',
    'proposal': 'đề xuất',
    'plan': 'kế hoạch',
    'strategy': 'chiến lược',
    'policy': 'chính sách',
    'rule': 'quy tắc',
    'regulation': 'quy định',
    'law': 'luật',
    'basis': 'cơ sở',
    'foundation': 'nền tảng',
    'source': 'nguồn',
    'origin': 'nguồn gốc',
    'beginning': 'bắt đầu',
    'start': 'khởi đầu',
    'end': 'kết thúc',
    'finish': 'hoàn thành',
    'completion': 'hoàn thành',
    'final': 'cuối cùng',
    'ultimate': 'tối hậu',
    'maximum': 'tối đa',
    'minimum': 'tối thiểu',
    'average': 'trung bình',
    'normal': 'bình thường',
    'regular': 'thường xuyên',
    'usual': 'thường',
    'rare': 'hiếm',
    'unique': 'độc đáo',
    'special': 'đặc biệt',
    'particular': 'cụ thể',
    'specific': 'cụ thể',
    'general': 'chung',
    'broad': 'rộng',
    'wide': 'rộng',
    'narrow': 'hẹp',
    'limited': 'hạn chế',
    'restricted': 'bị hạn chế',
    // Common daily words
    'hello': 'xin chào',
    'goodbye': 'tạm biệt',
    'thank': 'cảm ơn',
    'please': 'làm ơn',
    'yes': 'có',
    'no': 'không',
    'good': 'tốt',
    'bad': 'xấu',
    'big': 'to, lớn',
    'small': 'nhỏ',
    'new': 'mới',
    'old': 'cũ',
    'hot': 'nóng',
    'cold': 'lạnh',
    'water': 'nước',
    'food': 'thức ăn',
    'house': 'nhà',
    'car': 'xe hơi',
    'book': 'sách',
    'day': 'ngày',
    'night': 'đêm',
    'morning': 'buổi sáng',
    'afternoon': 'buổi chiều',
    'help': 'giúp',
    'teach': 'dạy',
    'learn': 'học',
    'understand': 'hiểu',
    'know': 'biết',
    'think': 'nghĩ',
    'feel': 'cảm thấy',
    'try': 'thử',
    'use': 'sử dụng',
    'live': 'sống',
    'family': 'gia đình',
    'friend': 'bạn',
    'student': 'học sinh',
    'teacher': 'giáo viên',
    'doctor': 'bác sĩ',
    'computer': 'máy tính',
    'phone': 'điện thoại',
    'internet': 'internet',
    'school': 'trường học',
    'hospital': 'bệnh viện',
    'restaurant': 'nhà hàng',
    'hotel': 'khách sạn',
    'money': 'tiền',
    'business': 'kinh doanh',
    'job': 'công việc',
    'company': 'công ty',
    'government': 'chính phủ',
    'country': 'đất nước',
    'city': 'thành phố',
    'music': 'âm nhạc',
    'movie': 'phim',
    'game': 'trò chơi',
    'sport': 'thể thao',
    'health': 'sức khỏe',
    'problem': 'vấn đề',
    'solution': 'giải pháp',
    'idea': 'ý tưởng',
    'success': 'thành công',
    'language': 'ngôn ngữ',
    'knowledge': 'kiến thức',
    'education': 'giáo dục',
    'information': 'thông tin',
    'question': 'câu hỏi',
    'classification': 'sự phân loại',
    'organization': 'tổ chức',
    'development': 'sự phát triển',
    'management': 'quản lý',
    'environment': 'môi trường',
    'technology': 'công nghệ',
    'communication': 'giao tiếp',
    'relationship': 'mối quan hệ',
    'opportunity': 'cơ hội',
    'experience': 'kinh nghiệm',
    'difference': 'sự khác biệt',
    'community': 'cộng đồng',
    'society': 'xã hội',
    'culture': 'văn hóa',
    'tradition': 'truyền thống',
    'history': 'lịch sử',
    'future': 'tương lai',
    'present': 'hiện tại',
    'past': 'quá khứ',
    'change': 'thay đổi',
    'create': 'tạo ra',
    'develop': 'phát triển',
    'improve': 'cải thiện',
    'increase': 'tăng',
    'decrease': 'giảm',
    'provide': 'cung cấp',
    'support': 'hỗ trợ',
    'include': 'bao gồm',
    'require': 'yêu cầu',
    'consider': 'xem xét',
    'determine': 'xác định',
    'establish': 'thiết lập',
    'maintain': 'duy trì',
    'continue': 'tiếp tục',
    'complete': 'hoàn thành',
    'achieve': 'đạt được',
    'receive': 'nhận',
    'accept': 'chấp nhận',
    'agree': 'đồng ý',
    'decide': 'quyết định',
    'choose': 'chọn',
    'prefer': 'thích hơn',
    'expect': 'mong đợi',
    'hope': 'hy vọng',
    'believe': 'tin',
    'imagine': 'tưởng tượng',
    'remember': 'nhớ',
    'forget': 'quên',
    'explain': 'giải thích',
    'describe': 'mô tả',
    'discuss': 'thảo luận',
    'suggest': 'đề xuất',
    'recommend': 'gợi ý',
    'advise': 'khuyên',
    'warn': 'cảnh báo',
    'protect': 'bảo vệ',
    'prepare': 'chuẩn bị',
    'organize': 'tổ chức',
    'plan': 'kế hoạch',
    'design': 'thiết kế',
    'build': 'xây dựng',
    'produce': 'sản xuất',
    'supply': 'cung cấp',
    'deliver': 'giao hàng',
    'serve': 'phục vụ',
    'offer': 'đề nghị',
    'share': 'chia sẻ',
    'connect': 'kết nối',
    'relate': 'liên quan',
    'compare': 'so sánh',
    'measure': 'đo lường',
    'test': 'kiểm tra',
    'check': 'kiểm tra',
    'examine': 'khám xét',
    'study': 'nghiên cứu',
    'research': 'nghiên cứu',
    'analyze': 'phân tích',
    'evaluate': 'đánh giá',
    'estimate': 'ước tính',
    'calculate': 'tính toán',
    'count': 'đếm',
    'collect': 'thu thập',
    'gather': 'tập hợp',
    'store': 'lưu trữ',
    'save': 'tiết kiệm',
    'spend': 'tiêu',
    'cost': 'chi phí',
    'price': 'giá',
    'value': 'giá trị',
    'quality': 'chất lượng',
    'standard': 'tiêu chuẩn',
    'level': 'mức độ',
    'degree': 'bằng cấp',
    'amount': 'số lượng',
    'number': 'số',
    'size': 'kích thước',
    'weight': 'trọng lượng',
    'length': 'chiều dài',
    'width': 'chiều rộng',
    'height': 'chiều cao',
    'distance': 'khoảng cách',
    'speed': 'tốc độ',
    'direction': 'hướng',
    'position': 'vị trí',
    'location': 'địa điểm',
    'place': 'nơi chốn',
    'area': 'khu vực',
    'region': 'vùng',
    'section': 'phần',
    'part': 'phần',
    'piece': 'mảnh',
    'element': 'yếu tố',
    'factor': 'nhân tố',
    'reason': 'lý do',
    'cause': 'nguyên nhân',
    'effect': 'tác động',
    'result': 'kết quả',
    'consequence': 'hậu quả',
    'purpose': 'mục đích',
    'goal': 'mục tiêu',
    'objective': 'mục tiêu',
    'target': 'mục tiêu',
    'aim': 'mục đích',
    'plan': 'kế hoạch',
    'strategy': 'chiến lược',
    'method': 'phương pháp',
    'way': 'cách',
    'process': 'quy trình',
    'procedure': 'thủ tục',
    'system': 'hệ thống',
    'structure': 'cấu trúc',
    'form': 'hình thức',
    'type': 'loại',
    'kind': 'loại',
    'category': 'danh mục',
    'class': 'lớp',
    'group': 'nhóm',
    'team': 'đội',
    'member': 'thành viên',
    'leader': 'lãnh đạo',
    'manager': 'quản lý',
    'director': 'giám đốc',
    'president': 'chủ tịch',
    'customer': 'khách hàng',
    'client': 'khách hàng',
    'user': 'người dùng',
    'player': 'người chơi',
    'worker': 'công nhân',
    'employee': 'nhân viên',
    'staff': 'nhân viên',
    'personnel': 'nhân sự',
    'professional': 'chuyên nghiệp',
    'expert': 'chuyên gia',
    'specialist': 'chuyên gia',
    'scientist': 'nhà khoa học',
    'engineer': 'kỹ sư',
    'technician': 'kỹ thuật viên',
    'artist': 'nghệ sĩ',
    'designer': 'nhà thiết kế',
    'writer': 'nhà văn',
    'author': 'tác giả',
    'journalist': 'nhà báo',
    'reporter': 'phóng viên',
    'editor': 'biên tập viên',
    'publisher': 'nhà xuất bản',
    'photographer': 'nhiếp ảnh gia',
    'musician': 'nhạc sĩ',
    'singer': 'ca sĩ',
    'actor': 'diễn viên',
    'director': 'đạo diễn',
    'producer': 'nhà sản xuất'
};

// Part of speech mapping from English to Vietnamese
const partOfSpeechMapping = {
    'noun': 'danh từ',
    'verb': 'động từ',
    'adjective': 'tính từ',
    'adverb': 'trạng từ',
    'pronoun': 'đại từ',
    'preposition': 'giới từ',
    'conjunction': 'liên từ',
    'interjection': 'thán từ',
    'determiner': 'từ hạn định',
    'article': 'mạo từ',
    'numeral': 'số từ',
    'exclamation': 'thán từ'
};

// Function to get concise meaning with academic focus
function getConciseMeaning(fullMeaning, word) {
    // If it's in our basic dictionary, use that for consistency
    if (basicDictionary[word.toLowerCase()]) {
        return basicDictionary[word.toLowerCase()];
    }
    
    // Otherwise, try to make the meaning more concise while preserving academic terminology
    let concise = fullMeaning.trim();
    
    // Preserve academic and formal terms
    // Remove common prefixes but keep technical language
    concise = concise.replace(/^(hành động của |quá trình của |trạng thái của |một |một cái |cái )/i, '');
    concise = concise.replace(/^(the act of |the process of |the state of |a |an |the )/i, '');
    
    // Enhance academic precision in Vietnamese
    concise = concise.replace(/something that is/gi, 'thứ là');
    concise = concise.replace(/someone who/gi, 'người');
    concise = concise.replace(/the quality of being/gi, 'tính chất');
    concise = concise.replace(/having the quality of/gi, 'có tính chất');
    concise = concise.replace(/characterized by/gi, 'đặc trưng bởi');
    concise = concise.replace(/relating to/gi, 'liên quan đến');
    concise = concise.replace(/pertaining to/gi, 'thuộc về');
    
    // Limit length but preserve academic terms
    if (concise.length > 60) {
        // Try to cut at a natural break point
        const words = concise.split(' ');
        if (words.length > 8) {
            concise = words.slice(0, 8).join(' ') + '...';
        } else {
            concise = concise.substring(0, 60).trim() + '...';
        }
    }
    
    // Remove trailing punctuation except important ones
    concise = concise.replace(/[,;:]$/, '').replace(/\.$/, '');
    
    return concise;
}

class VocabularyApp {
    constructor() {
        this.vocabulary = this.loadVocabulary();
        this.currentWordIndex = 0;
        this.currentMode = 'multiple-choice';
        this.practiceSession = {
            questions: [],
            currentQuestion: 0,
            score: 0,
            isActive: false
        };
        this.ocrData = {
            extractedText: '',
            filteredWords: [],
            selectedWords: []
        };
        // Reference global partOfSpeechMapping
        this.partOfSpeechMapping = partOfSpeechMapping;
        // Bulk selection state
        this.bulkSelection = {
            selectedWords: new Set(),
            isSelectionMode: false
        };
        this.initializeApp();
    }

    // Load vocabulary from localStorage or use default
    loadVocabulary() {
        const saved = localStorage.getItem('vocabulary');
        return saved ? JSON.parse(saved) : [...defaultVocabulary];
    }

    // Save vocabulary to localStorage
    saveVocabulary() {
        localStorage.setItem('vocabulary', JSON.stringify(this.vocabulary));
        this.updateStats();
    }

    // Initialize the app
    initializeApp() {
        this.bindEvents();
        this.updateStats();
        this.renderWordList();
        this.showRandomWord();
    }

    // Bind event listeners
    bindEvents() {
        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Flashcard events
        document.getElementById('flipCard').addEventListener('click', () => {
            this.flipCard();
        });

        document.getElementById('startLearning').addEventListener('click', () => {
            this.startLearning();
        });

        document.getElementById('knowWord').addEventListener('click', () => {
            this.markWordAsLearned();
        });

        document.getElementById('nextWord').addEventListener('click', () => {
            this.nextWord();
        });

        document.getElementById('pronunciationBtn').addEventListener('click', () => {
            this.pronounceWord();
        });

        // Practice events
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchPracticeMode(e.target.dataset.mode);
            });
        });

        document.getElementById('startPractice').addEventListener('click', () => {
            this.startPractice();
        });

        document.getElementById('checkAnswer').addEventListener('click', () => {
            this.checkTypingAnswer();
        });

        document.getElementById('typingInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.checkTypingAnswer();
            }
        });

        // Word list events
        document.getElementById('searchWords').addEventListener('input', (e) => {
            this.searchWords(e.target.value);
        });

        document.getElementById('filterStatus').addEventListener('change', (e) => {
            this.filterWords(e.target.value);
        });

        // Bulk actions events
        document.getElementById('selectAllWords').addEventListener('click', () => {
            this.selectAllWordsInList(true);
        });

        document.getElementById('deselectAllWords').addEventListener('click', () => {
            this.selectAllWordsInList(false);
        });

        document.getElementById('deleteSelectedWords').addEventListener('click', () => {
            this.deleteSelectedWords();
        });

        // Add word form
        document.getElementById('addWordForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addNewWord();
        });

        // Auto-lookup pronunciation when Enter is pressed in word input
        document.getElementById('newWord').addEventListener('keypress', async (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const word = e.target.value.trim();
                if (word) {
                    await this.autoLookupWordData(word);
                }
            }
        });

        // OCR events
        this.bindOCREvents();
    }

    // Switch between tabs
    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');

        // Special actions for specific tabs
        if (tabName === 'wordlist') {
            this.renderWordList();
        }
    }

    // Update statistics
    updateStats() {
        const totalWords = this.vocabulary.length;
        const learnedWords = this.vocabulary.filter(word => word.learned).length;
        const accuracy = totalWords > 0 ? Math.round((learnedWords / totalWords) * 100) : 0;

        document.getElementById('totalWords').textContent = totalWords;
        document.getElementById('learnedWords').textContent = learnedWords;
        document.getElementById('accuracy').textContent = `${accuracy}%`;
    }

    // Flashcard functionality
    showRandomWord() {
        if (this.vocabulary.length === 0) return;
        
        this.currentWordIndex = Math.floor(Math.random() * this.vocabulary.length);
        const word = this.vocabulary[this.currentWordIndex];
        
        document.getElementById('currentWord').textContent = word.word;
        document.getElementById('pronunciation').textContent = word.pronunciation;
        document.getElementById('meaning').textContent = word.meaning;
        document.getElementById('example').textContent = word.example;
        
        // Show part of speech info
        this.showPartOfSpeechInfo(word.partOfSpeech);
        
        // Reset card flip
        document.getElementById('flashcard').classList.remove('flipped');
    }

    flipCard() {
        document.getElementById('flashcard').classList.toggle('flipped');
    }

    startLearning() {
        this.showRandomWord();
        document.getElementById('startLearning').style.display = 'none';
        document.getElementById('knowWord').style.display = 'inline-flex';
        document.getElementById('nextWord').style.display = 'inline-flex';
    }

    markWordAsLearned() {
        if (this.vocabulary[this.currentWordIndex]) {
            this.vocabulary[this.currentWordIndex].learned = true;
            this.saveVocabulary();
            this.showMessage('Đã đánh dấu từ này là đã học!', 'success');
            this.nextWord();
        }
    }

    nextWord() {
        this.showRandomWord();
    }

    // Show part of speech information
    showPartOfSpeechInfo(partOfSpeech) {
        const partOfSpeechElement = document.getElementById('partOfSpeech');
        if (partOfSpeechElement && partOfSpeech && partOfSpeech !== 'chưa xác định') {
            // Get Vietnamese translation of part of speech
            const vietnamesePOS = this.partOfSpeechMapping[partOfSpeech.toLowerCase()] || partOfSpeech;
            partOfSpeechElement.textContent = vietnamesePOS;
            partOfSpeechElement.style.display = 'inline-block';
        } else if (partOfSpeechElement) {
            partOfSpeechElement.style.display = 'none';
        }
    }

    // Text-to-speech functionality
    pronounceWord() {
        if ('speechSynthesis' in window) {
            const word = document.getElementById('currentWord').textContent;
            const utterance = new SpeechSynthesisUtterance(word);
            utterance.lang = 'en-US';
            utterance.rate = 0.8;
            speechSynthesis.speak(utterance);
        } else {
            this.showMessage('Trình duyệt không hỗ trợ phát âm tự động', 'error');
        }
    }

    // Practice functionality
    switchPracticeMode(mode) {
        this.currentMode = mode;
        
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-mode="${mode}"]`).classList.add('active');

        document.querySelectorAll('.practice-mode').forEach(mode => {
            mode.classList.remove('active');
        });
        document.getElementById(mode).classList.add('active');
    }

    startPractice() {
        if (this.vocabulary.length < 4) {
            this.showMessage('Cần ít nhất 4 từ vựng để bắt đầu luyện tập!', 'error');
            return;
        }

        this.practiceSession = {
            questions: this.generatePracticeQuestions(),
            currentQuestion: 0,
            score: 0,
            isActive: true
        };

        document.getElementById('startPractice').style.display = 'none';
        document.querySelector('.practice-stats').style.display = 'flex';
        
        this.showPracticeQuestion();
    }

    generatePracticeQuestions() {
        const shuffled = [...this.vocabulary].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, Math.min(10, this.vocabulary.length));
    }

    showPracticeQuestion() {
        if (this.practiceSession.currentQuestion >= this.practiceSession.questions.length) {
            this.endPractice();
            return;
        }

        const question = this.practiceSession.questions[this.practiceSession.currentQuestion];
        
        document.getElementById('currentQuestion').textContent = this.practiceSession.currentQuestion + 1;
        document.getElementById('totalQuestions').textContent = this.practiceSession.questions.length;
        document.getElementById('score').textContent = this.practiceSession.score;

        if (this.currentMode === 'multiple-choice') {
            this.showMultipleChoiceQuestion(question);
        } else {
            this.showTypingQuestion(question);
        }
    }

    showMultipleChoiceQuestion(question) {
        document.getElementById('mcWord').textContent = question.word;
        
        const options = this.generateMultipleChoiceOptions(question);
        const optionsContainer = document.getElementById('mcOptions');
        optionsContainer.innerHTML = '';

        options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.addEventListener('click', () => {
                this.selectMultipleChoiceOption(optionElement, option === question.meaning);
            });
            optionsContainer.appendChild(optionElement);
        });
    }

    generateMultipleChoiceOptions(correctWord) {
        const options = [correctWord.meaning];
        const otherWords = this.vocabulary.filter(w => w.id !== correctWord.id);
        
        while (options.length < 4 && otherWords.length > 0) {
            const randomWord = otherWords.splice(Math.floor(Math.random() * otherWords.length), 1)[0];
            if (!options.includes(randomWord.meaning)) {
                options.push(randomWord.meaning);
            }
        }
        
        return options.sort(() => 0.5 - Math.random());
    }

    selectMultipleChoiceOption(element, isCorrect) {
        // Disable all options
        document.querySelectorAll('.option').forEach(option => {
            option.style.pointerEvents = 'none';
            if (option === element) {
                option.classList.add(isCorrect ? 'correct' : 'incorrect');
            } else if (isCorrect === false && option.textContent === this.practiceSession.questions[this.practiceSession.currentQuestion].meaning) {
                option.classList.add('correct');
            }
        });

        if (isCorrect) {
            this.practiceSession.score++;
        }

        setTimeout(() => {
            this.practiceSession.currentQuestion++;
            this.showPracticeQuestion();
        }, 1500);
    }

    showTypingQuestion(question) {
        document.getElementById('typingMeaning').textContent = question.meaning;
        document.getElementById('typingInput').value = '';
        document.getElementById('typingInput').focus();
    }

    checkTypingAnswer() {
        const userAnswer = document.getElementById('typingInput').value.trim().toLowerCase();
        const correctAnswer = this.practiceSession.questions[this.practiceSession.currentQuestion].word.toLowerCase();
        
        const isCorrect = userAnswer === correctAnswer;
        
        if (isCorrect) {
            this.practiceSession.score++;
            this.showMessage(`Chính xác! Đáp án: ${correctAnswer}`, 'success');
        } else {
            this.showMessage(`Sai rồi. Đáp án đúng là: ${correctAnswer}`, 'error');
        }

        setTimeout(() => {
            this.practiceSession.currentQuestion++;
            this.showPracticeQuestion();
        }, 2000);
    }

    endPractice() {
        const percentage = Math.round((this.practiceSession.score / this.practiceSession.questions.length) * 100);
        this.showMessage(`Kết thúc luyện tập! Điểm số: ${this.practiceSession.score}/${this.practiceSession.questions.length} (${percentage}%)`, 'success');
        
        document.getElementById('startPractice').style.display = 'inline-flex';
        document.querySelector('.practice-stats').style.display = 'none';
        
        this.practiceSession.isActive = false;
    }

    // Word list functionality
    renderWordList() {
        const searchTerm = document.getElementById('searchWords').value.toLowerCase();
        const filterStatus = document.getElementById('filterStatus').value;
        
        let filteredWords = this.vocabulary;
        
        if (searchTerm) {
            filteredWords = filteredWords.filter(word => 
                word.word.toLowerCase().includes(searchTerm) ||
                word.meaning.toLowerCase().includes(searchTerm)
            );
        }
        
        if (filterStatus !== 'all') {
            const isLearned = filterStatus === 'learned';
            filteredWords = filteredWords.filter(word => word.learned === isLearned);
        }
        
        const wordGrid = document.getElementById('wordGrid');
        wordGrid.innerHTML = '';
        
        filteredWords.forEach(word => {
            const wordCard = this.createWordCard(word);
            wordGrid.appendChild(wordCard);
        });
        
        // Update bulk actions visibility and count
        this.updateBulkActionsDisplay();
    }

    createWordCard(word) {
        const card = document.createElement('div');
        card.className = 'word-card';
        card.dataset.wordId = word.id;
        
        // Check if word is selected
        if (this.bulkSelection.selectedWords.has(word.id)) {
            card.classList.add('selected');
        }
        
        card.innerHTML = `
            <input type="checkbox" class="word-card-checkbox" 
                   ${this.bulkSelection.selectedWords.has(word.id) ? 'checked' : ''} 
                   onchange="app.toggleWordSelection(${word.id}, this.checked)">
            <div class="word-card-header">
                <div class="word-title">${word.word}</div>
                <div class="word-status ${word.learned ? 'learned' : 'unlearned'}">
                    ${word.learned ? 'Đã học' : 'Chưa học'}
                </div>
            </div>
            <div class="word-pronunciation">${word.pronunciation}</div>
            ${word.partOfSpeech && word.partOfSpeech !== 'chưa xác định' ? 
                `<div class="word-part-of-speech">${this.partOfSpeechMapping[word.partOfSpeech.toLowerCase()] || word.partOfSpeech}</div>` : ''}
            <div class="word-meaning" id="meaning-${word.id}">${word.meaning}</div>
            <div class="meaning-edit-form" id="edit-form-${word.id}">
                <input type="text" class="meaning-edit-input" id="edit-input-${word.id}" value="${word.meaning}">
                <div class="meaning-edit-buttons">
                    <button class="btn-edit" onclick="app.saveMeaningEdit(${word.id})">
                        <i class="fas fa-save"></i> Lưu
                    </button>
                    <button class="btn-cancel" onclick="app.cancelMeaningEdit(${word.id})">
                        <i class="fas fa-times"></i> Hủy
                    </button>
                </div>
            </div>
            <div class="word-example">${word.example}</div>
            <div class="word-actions">
                <button class="btn btn-primary btn-small" onclick="app.pronounceWordById(${word.id})">
                    <i class="fas fa-volume-up"></i> Phát âm
                </button>
                <button class="edit-meaning-btn" onclick="app.editMeaning(${word.id})">
                    <i class="fas fa-edit"></i> Sửa nghĩa
                </button>
                <button class="btn ${word.learned ? 'btn-warning' : 'btn-success'} btn-small" 
                        onclick="app.toggleWordStatus(${word.id})">
                    <i class="fas ${word.learned ? 'fa-undo' : 'fa-check'}"></i> 
                    ${word.learned ? 'Chưa học' : 'Đã học'}
                </button>
                <button class="btn btn-danger btn-small" onclick="app.deleteWord(${word.id})">
                    <i class="fas fa-trash"></i> Xóa
                </button>
            </div>
        `;
        
        return card;
    }

    searchWords(searchTerm) {
        this.renderWordList();
    }

    filterWords(filterStatus) {
        this.renderWordList();
    }

    pronounceWordById(wordId) {
        const word = this.vocabulary.find(w => w.id === wordId);
        if (word && 'speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(word.word);
            utterance.lang = 'en-US';
            utterance.rate = 0.8;
            speechSynthesis.speak(utterance);
        }
    }

    toggleWordStatus(wordId) {
        const wordIndex = this.vocabulary.findIndex(w => w.id === wordId);
        if (wordIndex !== -1) {
            this.vocabulary[wordIndex].learned = !this.vocabulary[wordIndex].learned;
            this.saveVocabulary();
            this.renderWordList();
        }
    }

    deleteWord(wordId) {
        if (confirm('Bạn có chắc chắn muốn xóa từ này?')) {
            this.vocabulary = this.vocabulary.filter(w => w.id !== wordId);
            this.saveVocabulary();
            this.renderWordList();
            this.showMessage('Đã xóa từ thành công!', 'success');
        }
    }

    // Dictionary API functions
    async autoLookupWordData(word) {
        const loadingMsg = this.showMessage(`Đang tra cứu từ "${word}"...`, 'info');
        
        try {
            // Use Free Dictionary API
            const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
            
            if (response.ok) {
                const data = await response.json();
                const wordData = data[0];
                
                // Extract pronunciation
                let pronunciation = '';
                if (wordData.phonetics && wordData.phonetics.length > 0) {
                    // Try to find phonetic with text
                    const phoneticWithText = wordData.phonetics.find(p => p.text);
                    if (phoneticWithText) {
                        pronunciation = phoneticWithText.text;
                    } else if (wordData.phonetics[0].text) {
                        pronunciation = wordData.phonetics[0].text;
                    }
                }
                
                // Extract meaning (first definition) and part of speech
                let englishMeaning = '';
                let partOfSpeech = 'unknown';
                if (wordData.meanings && wordData.meanings.length > 0) {
                    const firstMeaning = wordData.meanings[0];
                    partOfSpeech = firstMeaning.partOfSpeech || 'unknown';
                    if (firstMeaning.definitions && firstMeaning.definitions.length > 0) {
                        englishMeaning = firstMeaning.definitions[0].definition;
                    }
                }
                
                // Extract example
                let example = '';
                if (wordData.meanings && wordData.meanings.length > 0) {
                    for (const meaning of wordData.meanings) {
                        if (meaning.definitions) {
                            for (const def of meaning.definitions) {
                                if (def.example) {
                                    example = def.example;
                                    break;
                                }
                            }
                            if (example) break;
                        }
                    }
                }
                
                // Translate meaning to Vietnamese using LibreTranslate for academic accuracy
                let vietnameseMeaning = '';
                if (englishMeaning) {
                    loadingMsg.textContent = `Đang dịch nghĩa từ "${word}" sang tiếng Việt (LibreTranslate)...`;
                    const fullTranslation = await this.translateToVietnamese(englishMeaning);
                    vietnameseMeaning = getConciseMeaning(fullTranslation, word);
                }
                
                // Fill the form
                if (pronunciation) {
                    document.getElementById('newPronunciation').value = pronunciation;
                }
                if (vietnameseMeaning) {
                    document.getElementById('newMeaning').value = vietnameseMeaning;
                }
                if (example) {
                    document.getElementById('newExample').value = example;
                }
                
                // Set part of speech in the form
                if (partOfSpeech !== 'unknown') {
                    const posSelect = document.getElementById('newPartOfSpeech');
                    if (posSelect) {
                        posSelect.value = partOfSpeech;
                    }
                }
                
                if (loadingMsg) loadingMsg.remove();
                
                if (pronunciation || vietnameseMeaning) {
                    this.showMessage('Đã tra cứu và dịch thành công! Vui lòng kiểm tra và chỉnh sửa thông tin nếu cần.', 'success');
                } else {
                    this.showMessage('Tìm thấy từ nhưng không có đủ thông tin. Vui lòng nhập thủ công.', 'warning');
                }
                
            } else {
                throw new Error('Word not found');
            }
            
        } catch (error) {
            console.error('Dictionary lookup error:', error);
            if (loadingMsg) loadingMsg.remove();
            this.showMessage('Không tìm thấy từ trong từ điển. Vui lòng nhập thông tin thủ công.', 'warning');
        }
    }

    async lookupWordMeaning(word) {
        try {
            const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
            
            if (response.ok) {
                const data = await response.json();
                const wordData = data[0];
                
                let pronunciation = '';
                if (wordData.phonetics && wordData.phonetics.length > 0) {
                    const phoneticWithText = wordData.phonetics.find(p => p.text);
                    if (phoneticWithText) {
                        pronunciation = phoneticWithText.text;
                    }
                }
                
                let englishMeaning = '';
                let partOfSpeech = 'unknown';
                if (wordData.meanings && wordData.meanings.length > 0) {
                    const firstMeaning = wordData.meanings[0];
                    partOfSpeech = firstMeaning.partOfSpeech || 'unknown';
                    if (firstMeaning.definitions && firstMeaning.definitions.length > 0) {
                        englishMeaning = firstMeaning.definitions[0].definition;
                    }
                }
                
                let example = '';
                if (wordData.meanings && wordData.meanings.length > 0) {
                    for (const meaningObj of wordData.meanings) {
                        if (meaningObj.definitions) {
                            for (const def of meaningObj.definitions) {
                                if (def.example) {
                                    example = def.example;
                                    break;
                                }
                            }
                            if (example) break;
                        }
                    }
                }
                
                // Translate meaning to Vietnamese using LibreTranslate for academic accuracy
                let vietnameseMeaning = '';
                if (englishMeaning) {
                    const fullTranslation = await this.translateToVietnamese(englishMeaning);
                    vietnameseMeaning = getConciseMeaning(fullTranslation, word);
                }
                
                return {
                    pronunciation: pronunciation || `/${word}/`,
                    meaning: vietnameseMeaning || 'cần tra cứu nghĩa',
                    example: example || `Example: ${word}`,
                    partOfSpeech: partOfSpeechMapping[partOfSpeech] || 'chưa xác định'
                };
            }
        } catch (error) {
            console.error('Dictionary API error:', error);
        }
        
        // Fallback
        return {
            pronunciation: `/${word}/`,
            meaning: 'cần tra cứu nghĩa',
            example: `Example: ${word}`,
            partOfSpeech: 'chưa xác định'
        };
    }

    // Enhanced translation function with multiple fallbacks for accuracy
    async translateToVietnamese(text) {
        try {
            // Clean text
            const cleanText = text.toLowerCase().trim();
            
            // Check if it's a simple word in our offline dictionary first
            const words = cleanText.split(' ');
            if (words.length === 1 && basicDictionary[words[0]]) {
                return basicDictionary[words[0]];
            }
            
            // For phrases, try to translate word by word if they're all in dictionary
            if (words.length <= 3) {
                const translatedWords = words.map(word => {
                    const cleanWord = word.replace(/[^a-zA-Z]/g, '');
                    return basicDictionary[cleanWord] || word;
                });
                
                // If at least half the words were translated, use this
                const translatedCount = translatedWords.filter((word, index) => 
                    basicDictionary[words[index].replace(/[^a-zA-Z]/g, '')] !== undefined
                ).length;
                
                if (translatedCount >= Math.ceil(words.length / 2)) {
                    return translatedWords.join(' ');
                }
            }
            
            // Try multiple translation APIs for better accuracy
            const truncatedText = text.replace(/[^\w\s.,!?-]/g, '').substring(0, 100);
            
            // First try: LibreTranslate
            try {
                const response = await fetch('https://libretranslate.de/translate', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        q: truncatedText,
                        source: 'en',
                        target: 'vi',
                        format: 'text'
                    })
                });
                
                if (response.ok) {
                    const data = await response.json();
                    if (data.translatedText && data.translatedText.trim()) {
                        let translated = data.translatedText.trim();
                        
                        // Check if translation is valid (not mostly English)
                        const englishWordCount = (translated.match(/[a-zA-Z]{3,}/g) || []).length;
                        const totalWords = translated.split(' ').length;
                        
                        if (englishWordCount < totalWords * 0.3) {
                            return this.cleanTranslation(translated);
                        }
                    }
                }
            } catch (error) {
                console.log('LibreTranslate failed, trying backup...');
            }
            
            // Second try: MyMemory as backup
            try {
                const response = await fetch(
                    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(truncatedText)}&langpair=en|vi`
                );
                
                if (response.ok) {
                    const data = await response.json();
                    if (data.responseStatus === 200 && data.responseData && data.responseData.translatedText) {
                        let translated = data.responseData.translatedText;
                        
                        // Check if translation is valid
                        const englishWordCount = (translated.match(/[a-zA-Z]{3,}/g) || []).length;
                        const totalWords = translated.split(' ').length;
                        
                        if (englishWordCount < totalWords * 0.4) {
                            return this.cleanTranslation(translated);
                        }
                    }
                }
            } catch (error) {
                console.log('MyMemory also failed...');
            }
            
        } catch (error) {
            console.error('Translation error:', error);
        }
        
        // Final fallback: Enhanced dictionary lookup
        return this.fallbackTranslation(text);
    }
    
    // Clean and optimize translation for academic use
    cleanTranslation(translated) {
        let clean = translated.trim();
        
        // Remove unnecessary prefixes
        clean = clean.replace(/^(hành động của |quá trình của |trạng thái của |một |một cái |cái )/i, '');
        clean = clean.replace(/^(the |a |an )/i, '');
        
        // Fix common translation issues
        clean = clean.replace(/\s+/g, ' '); // Multiple spaces
        clean = clean.replace(/^[,.\s]+|[,.\s]+$/g, ''); // Leading/trailing punctuation
        
        // Ensure proper Vietnamese grammar
        clean = clean.charAt(0).toLowerCase() + clean.slice(1);
        
        return clean;
    }
    
    // Enhanced fallback translation using dictionary
    fallbackTranslation(text) {
        const words = text.toLowerCase().split(/[\s.,!?;:]+/);
        const translatedWords = [];
        let translatedCount = 0;
        
        for (const word of words) {
            const cleanWord = word.replace(/[^a-zA-Z]/g, '');
            if (basicDictionary[cleanWord]) {
                translatedWords.push(basicDictionary[cleanWord]);
                translatedCount++;
            } else {
                translatedWords.push(cleanWord);
            }
        }
        
        const result = translatedWords.join(' ');
        
        // If we translated at least some words, return result
        if (translatedCount > 0) {
            return result;
        }
        
        // Last resort: return text with note
        return text + ' (cần dịch thủ công)';
    }

    // Add new word functionality
    addNewWord() {
        const word = document.getElementById('newWord').value.trim();
        const pronunciation = document.getElementById('newPronunciation').value.trim();
        const meaning = document.getElementById('newMeaning').value.trim();
        const example = document.getElementById('newExample').value.trim();
        const partOfSpeech = document.getElementById('newPartOfSpeech')?.value.trim() || '';

        if (!word || !meaning) {
            this.showMessage('Vui lòng nhập từ tiếng Anh và nghĩa tiếng Việt!', 'error');
            return;
        }

        // Check if word already exists
        if (this.vocabulary.some(v => v.word.toLowerCase() === word.toLowerCase())) {
            this.showMessage('Từ này đã tồn tại trong danh sách!', 'error');
            return;
        }

        const newWord = {
            id: Date.now(),
            word: word,
            pronunciation: pronunciation || `/${word}/`,
            meaning: meaning,
            example: example || `Example: ${word}`,
            partOfSpeech: partOfSpeech || 'chưa xác định',
            learned: false
        };

        this.vocabulary.push(newWord);
        this.saveVocabulary();
        
        // Clear form
        document.getElementById('addWordForm').reset();
        
        // Refresh word list and stats if on wordlist tab
        if (document.getElementById('wordlist').classList.contains('active')) {
            this.renderWordList();
        }
        this.updateStats();
        
        this.showMessage('Đã thêm từ mới thành công!', 'success');
    }

    // OCR functionality
    bindOCREvents() {
        const uploadArea = document.getElementById('uploadArea');
        const imageInput = document.getElementById('imageInput');
        const processImageBtn = document.getElementById('processImage');
        const changeImageBtn = document.getElementById('changeImage');
        const extractWordsBtn = document.getElementById('extractWords');
        const addSelectedWordsBtn = document.getElementById('addSelectedWords');
        const selectAllBtn = document.getElementById('selectAllWords');
        const deselectAllBtn = document.getElementById('deselectAllWords');

        // Upload area click
        uploadArea.addEventListener('click', () => {
            imageInput.click();
        });

        // Drag and drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleImageUpload(files[0]);
            }
        });

        // File input change
        imageInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.handleImageUpload(e.target.files[0]);
            }
        });

        // Change image button
        changeImageBtn.addEventListener('click', () => {
            imageInput.click();
        });

        // Process image button
        processImageBtn.addEventListener('click', () => {
            this.processImageWithOCR();
        });

        // Extract words button
        extractWordsBtn.addEventListener('click', () => {
            this.extractWordsFromText();
        });

        // Bulk actions
        addSelectedWordsBtn.addEventListener('click', () => {
            this.addSelectedWordsToVocabulary();
        });

        selectAllBtn.addEventListener('click', () => {
            this.selectAllOCRWords(true);
        });

        deselectAllBtn.addEventListener('click', () => {
            this.selectAllOCRWords(false);
        });
    }

    handleImageUpload(file) {
        // Validate file
        if (!file.type.startsWith('image/')) {
            this.showMessage('Vui lòng chọn file ảnh hợp lệ!', 'error');
            return;
        }

        if (file.size > 10 * 1024 * 1024) { // 10MB
            this.showMessage('File ảnh quá lớn! Vui lòng chọn file nhỏ hơn 10MB.', 'error');
            return;
        }

        // Show preview
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('previewImg').src = e.target.result;
            document.getElementById('uploadArea').style.display = 'none';
            document.getElementById('imagePreview').style.display = 'block';
            document.getElementById('processImage').disabled = false;
            
            // Reset previous results
            this.resetOCRResults();
        };
        reader.readAsDataURL(file);
    }

    resetOCRResults() {
        document.getElementById('extractedTextSection').style.display = 'none';
        document.getElementById('filteredWordsSection').style.display = 'none';
        this.ocrData = {
            extractedText: '',
            filteredWords: [],
            selectedWords: []
        };
    }

    async processImageWithOCR() {
        const img = document.getElementById('previewImg');
        const processingIndicator = document.getElementById('processingIndicator');
        const processBtn = document.getElementById('processImage');

        try {
            // Show processing indicator
            processingIndicator.style.display = 'flex';
            processBtn.disabled = true;

            // Use Tesseract.js to extract text
            const { data: { text } } = await Tesseract.recognize(
                img,
                'eng',
                {
                    logger: m => {
                        if (m.status === 'recognizing text') {
                            const progress = Math.round(m.progress * 100);
                            processingIndicator.innerHTML = `
                                <i class="fas fa-spinner fa-spin"></i>
                                <span>Đang nhận diện văn bản... ${progress}%</span>
                            `;
                        }
                    }
                }
            );

            this.ocrData.extractedText = text.trim();
            
            if (this.ocrData.extractedText) {
                this.showExtractedText(this.ocrData.extractedText);
                this.showMessage('Trích xuất văn bản thành công!', 'success');
            } else {
                this.showMessage('Không tìm thấy văn bản trong ảnh. Hãy thử với ảnh khác.', 'error');
            }

        } catch (error) {
            console.error('OCR Error:', error);
            this.showMessage('Có lỗi xảy ra khi xử lý ảnh. Vui lòng thử lại.', 'error');
        } finally {
            processingIndicator.style.display = 'none';
            processBtn.disabled = false;
        }
    }

    showExtractedText(text) {
        document.getElementById('extractedText').textContent = text;
        document.getElementById('extractedTextSection').style.display = 'block';
    }

    extractWordsFromText() {
        const text = this.ocrData.extractedText;
        const includeCommonWords = document.getElementById('includeCommonWords').checked;
        const minimumLength = document.getElementById('minimumLength').checked;

        // Common English words to potentially exclude
        const commonWords = new Set([
            'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by',
            'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did',
            'will', 'would', 'could', 'should', 'may', 'might', 'can', 'must', 'shall',
            'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
            'my', 'your', 'his', 'her', 'its', 'our', 'their', 'this', 'that', 'these', 'those'
        ]);

        // Extract words using regex
        const wordRegex = /\b[a-zA-Z]+\b/g;
        const words = text.match(wordRegex) || [];
        
        // Filter and process words
        const processedWords = new Set();
        
        words.forEach(word => {
            const cleanWord = word.toLowerCase().trim();
            
            // Apply filters
            if (minimumLength && cleanWord.length < 3) return;
            if (!includeCommonWords && commonWords.has(cleanWord)) return;
            if (cleanWord.length < 2) return; // Always exclude very short words
            
            processedWords.add(cleanWord);
        });

        // Convert to array and create word candidates
        this.ocrData.filteredWords = Array.from(processedWords).map(word => ({
            word: word,
            selected: false,
            exists: this.vocabulary.some(v => v.word.toLowerCase() === word.toLowerCase())
        }));

        this.showFilteredWords();
    }

    showFilteredWords() {
        const grid = document.getElementById('filteredWordsGrid');
        grid.innerHTML = '';

        if (this.ocrData.filteredWords.length === 0) {
            grid.innerHTML = '<p style="text-align: center; color: #6b7280; grid-column: 1 / -1;">Không tìm thấy từ vựng nào phù hợp.</p>';
            document.getElementById('filteredWordsSection').style.display = 'block';
            return;
        }

        this.ocrData.filteredWords.forEach((wordData, index) => {
            const wordCard = document.createElement('div');
            wordCard.className = `word-candidate ${wordData.exists ? 'duplicate' : ''}`;
            
            wordCard.innerHTML = `
                <div class="word-candidate-header">
                    <span class="word-candidate-text">${wordData.word}</span>
                    <input type="checkbox" class="word-candidate-checkbox" 
                           ${wordData.selected ? 'checked' : ''} 
                           onchange="app.toggleOCRWordSelection(${index})">
                </div>
                <div class="word-candidate-status ${wordData.exists ? 'exists' : 'new'}">
                    ${wordData.exists ? 'Đã có trong danh sách' : 'Từ mới'}
                </div>
            `;

            grid.appendChild(wordCard);
        });

        // Add stats summary
        this.updateFilteredWordsStats();
        document.getElementById('filteredWordsSection').style.display = 'block';
    }

    updateFilteredWordsStats() {
        const total = this.ocrData.filteredWords.length;
        const newWords = this.ocrData.filteredWords.filter(w => !w.exists).length;
        const selected = this.ocrData.filteredWords.filter(w => w.selected).length;

        // Add or update stats summary
        let statsDiv = document.querySelector('.stats-summary');
        if (!statsDiv) {
            statsDiv = document.createElement('div');
            statsDiv.className = 'stats-summary';
            document.getElementById('filteredWordsSection').insertBefore(
                statsDiv, 
                document.querySelector('.bulk-actions')
            );
        }

        statsDiv.innerHTML = `
            <div class="stat-item">
                <span class="stat-number">${total}</span>
                <span class="stat-label">Tổng từ tìm thấy</span>
            </div>
            <div class="stat-item">
                <span class="stat-number">${newWords}</span>
                <span class="stat-label">Từ mới</span>
            </div>
            <div class="stat-item">
                <span class="stat-number">${selected}</span>
                <span class="stat-label">Đã chọn</span>
            </div>
        `;
    }

    toggleOCRWordSelection(index) {
        this.ocrData.filteredWords[index].selected = !this.ocrData.filteredWords[index].selected;
        this.updateFilteredWordsStats();
    }

    selectAllOCRWords(selectAll) {
        this.ocrData.filteredWords.forEach(word => {
            word.selected = selectAll;
        });
        
        // Update checkboxes
        document.querySelectorAll('.word-candidate-checkbox').forEach((checkbox, index) => {
            checkbox.checked = selectAll;
        });
        
        this.updateFilteredWordsStats();
    }

    async addSelectedWordsToVocabulary() {
        const selectedWords = this.ocrData.filteredWords.filter(w => w.selected && !w.exists);
        
        if (selectedWords.length === 0) {
            this.showMessage('Vui lòng chọn ít nhất một từ mới để thêm!', 'error');
            return;
        }

        let addedCount = 0;
        const totalWords = selectedWords.length;
        const processingMsg = this.showMessage(`Đang tra cứu và thêm ${totalWords} từ vào danh sách...`, 'info');

        for (let i = 0; i < selectedWords.length; i++) {
            const wordData = selectedWords[i];
            
            try {
                // Update progress message
                if (processingMsg) {
                    processingMsg.textContent = `Đang tra cứu từ "${wordData.word}" (${i + 1}/${totalWords})...`;
                }

                // Lookup word data from dictionary API
                const lookupResult = await this.lookupWordMeaning(wordData.word);
                
                const newWord = {
                    id: Date.now() + addedCount, // Ensure unique IDs
                    word: wordData.word,
                    pronunciation: lookupResult.pronunciation,
                    meaning: lookupResult.meaning,
                    example: lookupResult.example,
                    partOfSpeech: lookupResult.partOfSpeech || 'chưa xác định',
                    learned: false
                };

                this.vocabulary.push(newWord);
                addedCount++;
                
                // Small delay to ensure unique timestamps and avoid rate limiting
                await new Promise(resolve => setTimeout(resolve, 200));
                
            } catch (error) {
                console.error('Error adding word:', wordData.word, error);
                
                // Add word with basic info even if lookup fails
                const newWord = {
                    id: Date.now() + addedCount,
                    word: wordData.word,
                    pronunciation: `/${wordData.word}/`,
                    meaning: 'Cần tra cứu nghĩa',
                    example: `Example: ${wordData.word}`,
                    partOfSpeech: 'chưa xác định',
                    learned: false
                };

                this.vocabulary.push(newWord);
                addedCount++;
                
                await new Promise(resolve => setTimeout(resolve, 100));
            }
        }

        this.saveVocabulary();
        
        if (processingMsg) processingMsg.remove();
        
        if (addedCount > 0) {
            const successWords = this.vocabulary.slice(-addedCount).filter(w => w.meaning !== 'Cần tra cứu nghĩa').length;
            const fallbackWords = addedCount - successWords;
            
            let message = `✅ Đã thêm ${addedCount} từ vào danh sách!\n`;
            if (successWords > 0) {
                message += `📖 ${successWords} từ đã tra cứu thành công nghĩa và phiên âm.\n`;
            }
            if (fallbackWords > 0) {
                message += `⚠️ ${fallbackWords} từ cần tra cứu thêm nghĩa trong tab "Danh sách từ".`;
            }
            
            this.showMessage(message, 'success');
            
            // Reset selections
            this.ocrData.filteredWords.forEach(word => word.selected = false);
            this.showFilteredWords();
            
            // Update stats and word list
            this.updateStats();
            if (document.getElementById('wordlist').classList.contains('active')) {
                this.renderWordList();
            }
        } else {
            this.showMessage('Không thể thêm từ nào. Vui lòng thử lại.', 'error');
        }
    }

    // Bulk Selection Functions
    toggleWordSelection(wordId, isSelected) {
        if (isSelected) {
            this.bulkSelection.selectedWords.add(wordId);
        } else {
            this.bulkSelection.selectedWords.delete(wordId);
        }
        
        // Update card appearance
        const card = document.querySelector(`[data-word-id="${wordId}"]`);
        if (card) {
            if (isSelected) {
                card.classList.add('selected');
            } else {
                card.classList.remove('selected');
            }
        }
        
        this.updateBulkActionsDisplay();
    }

    selectAllWordsInList(selectAll) {
        const checkboxes = document.querySelectorAll('.word-card-checkbox');
        
        checkboxes.forEach(checkbox => {
            const wordId = parseInt(checkbox.getAttribute('onchange').match(/\d+/)[0]);
            checkbox.checked = selectAll;
            
            if (selectAll) {
                this.bulkSelection.selectedWords.add(wordId);
                checkbox.closest('.word-card').classList.add('selected');
            } else {
                this.bulkSelection.selectedWords.delete(wordId);
                checkbox.closest('.word-card').classList.remove('selected');
            }
        });
        
        this.updateBulkActionsDisplay();
    }

    updateBulkActionsDisplay() {
        const bulkActions = document.getElementById('bulkActions');
        const selectedCount = document.getElementById('selectedCount');
        const count = this.bulkSelection.selectedWords.size;
        
        if (count > 0) {
            bulkActions.style.display = 'flex';
            selectedCount.textContent = count;
        } else {
            bulkActions.style.display = 'none';
        }
    }

    deleteSelectedWords() {
        const selectedIds = Array.from(this.bulkSelection.selectedWords);
        
        if (selectedIds.length === 0) {
            this.showMessage('Vui lòng chọn ít nhất một từ để xóa!', 'error');
            return;
        }
        
        const confirmMessage = `Bạn có chắc chắn muốn xóa ${selectedIds.length} từ đã chọn?`;
        if (confirm(confirmMessage)) {
            // Remove words from vocabulary
            this.vocabulary = this.vocabulary.filter(word => !selectedIds.includes(word.id));
            
            // Clear selection
            this.bulkSelection.selectedWords.clear();
            
            // Save and update UI
            this.saveVocabulary();
            this.renderWordList();
            this.updateStats();
            
            this.showMessage(`Đã xóa ${selectedIds.length} từ thành công!`, 'success');
        }
    }

    // Edit Meaning Functions
    editMeaning(wordId) {
        const meaningDiv = document.getElementById(`meaning-${wordId}`);
        const editForm = document.getElementById(`edit-form-${wordId}`);
        const input = document.getElementById(`edit-input-${wordId}`);
        
        if (meaningDiv && editForm && input) {
            meaningDiv.style.display = 'none';
            editForm.classList.add('active');
            input.focus();
            input.select();
        }
    }

    saveMeaningEdit(wordId) {
        const meaningDiv = document.getElementById(`meaning-${wordId}`);
        const editForm = document.getElementById(`edit-form-${wordId}`);
        const input = document.getElementById(`edit-input-${wordId}`);
        
        if (meaningDiv && editForm && input) {
            const newMeaning = input.value.trim();
            
            if (!newMeaning) {
                this.showMessage('Nghĩa không được để trống!', 'error');
                return;
            }
            
            // Update vocabulary data
            const wordIndex = this.vocabulary.findIndex(w => w.id === wordId);
            if (wordIndex !== -1) {
                this.vocabulary[wordIndex].meaning = newMeaning;
                this.saveVocabulary();
                
                // Update display
                meaningDiv.textContent = newMeaning;
                meaningDiv.style.display = 'block';
                editForm.classList.remove('active');
                
                this.showMessage('Đã cập nhật nghĩa từ thành công!', 'success');
            }
        }
    }

    cancelMeaningEdit(wordId) {
        const meaningDiv = document.getElementById(`meaning-${wordId}`);
        const editForm = document.getElementById(`edit-form-${wordId}`);
        const input = document.getElementById(`edit-input-${wordId}`);
        
        if (meaningDiv && editForm && input) {
            // Reset input to original value
            const word = this.vocabulary.find(w => w.id === wordId);
            if (word) {
                input.value = word.meaning;
            }
            
            // Show original meaning, hide edit form
            meaningDiv.style.display = 'block';
            editForm.classList.remove('active');
        }
    }

    // Utility functions
    showMessage(message, type) {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.message');
        existingMessages.forEach(msg => msg.remove());

        const messageElement = document.createElement('div');
        messageElement.className = `message ${type}`;
        messageElement.textContent = message;
        
        const activeTab = document.querySelector('.tab-content.active');
        activeTab.insertBefore(messageElement, activeTab.firstChild);
        
        if (type !== 'info') {
            setTimeout(() => {
                messageElement.remove();
            }, 3000);
        }
        
        return messageElement; // Return element so it can be manually removed
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new VocabularyApp();
});

// Export functions for global access
window.pronounceWordById = (wordId) => app.pronounceWordById(wordId);
window.toggleWordStatus = (wordId) => app.toggleWordStatus(wordId);
window.deleteWord = (wordId) => app.deleteWord(wordId);

// Bulk selection functions for word list
window.toggleWordSelection = (wordId, isSelected) => app.toggleWordSelection(wordId, isSelected);

// Edit meaning functions
window.editMeaning = (wordId) => app.editMeaning(wordId);
window.saveMeaningEdit = (wordId) => app.saveMeaningEdit(wordId);
window.cancelMeaningEdit = (wordId) => app.cancelMeaningEdit(wordId);

// OCR helper functions (need to be global for onclick handlers)
window.toggleOCRWordSelection = (index) => app.toggleOCRWordSelection(index);
