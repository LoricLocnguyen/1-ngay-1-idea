import { buildCategoryIdeas } from "./builder";

export const gioiHonIdeas = buildCategoryIdeas("gioi-hon", [
  {
    t: "Đọc kỹ một bài phân tích chuyên sâu trong lĩnh vực bạn theo đuổi",
    d: "Chọn một bài báo khoa học hoặc bài viết dài chất lượng thay cho các tin ngắn lướt nhanh.",
    w: "Rèn sức bền đọc hiểu tài liệu sâu và cập nhật góc nhìn chuyên gia.",
    s: ["Tìm một bài viết uy tín dài khoảng 2.000 chữ về ngành của bạn", "Đọc từ đầu đến cuối không nhảy cóc và gạch chân 3 luận điểm chính", "Viết lại tóm tắt ngắn gọn bằng ngôn ngữ của chính bạn"],
    m: 30, df: "Vua", tg: ["doc-sau", "chuyen-mon"]
  },
  {
    t: "Học và dùng thành thạo một phím tắt hoặc công thức Excel/Sheets mới",
    d: "Tìm hiểu một hàm xử lý dữ liệu hoặc thủ thuật tăng tốc bảng tính chưa từng dùng.",
    w: "Kỹ năng xử lý bảng tính sắc bén giúp tiết kiệm hàng giờ thao tác thủ công.",
    s: ["Chọn một hàm hữu ích như XLOOKUP, INDEX-MATCH hoặc QUERY", "Xem hướng dẫn 5 phút và tự tạo bảng dữ liệu mẫu để chạy thử", "Áp dụng thử vào một file công việc hoặc chi tiêu cá nhân"],
    m: 15, df: "De", tg: ["cong-cu", "excel"]
  },
  {
    t: "Tóm tắt nội dung một chương sách bằng sơ đồ tư duy giấy",
    d: "Vẽ sơ đồ nhánh các ý chính của một chương sách đang đọc ra tờ giấy trắng.",
    w: "Chuyển kiến thức tuyến tính thành cấu trúc hình ảnh giúp nhớ lâu gấp ba lần.",
    s: ["Đọc lại phần mục lục và tiêu đề phụ của chương sách", "Đặt chủ đề trung tâm ở giữa trang giấy và vẽ các nhánh chính", "Tự giảng lại chương sách đó trong 2 phút chỉ dựa vào sơ đồ vừa vẽ"],
    m: 30, df: "Vua", tg: ["mindmap", "doc-sach"]
  },
  {
    t: "Giải thích một khái niệm phức tạp cho người mới bằng ngôn ngữ đơn giản",
    d: "Áp dụng kỹ thuật Feynman: viết lời giải thích như thể đang nói cho học sinh cấp hai.",
    w: "Phơi bày ngay những lỗ hổng hiểu biết mơ hồ mà bạn tưởng mình đã biết rõ.",
    s: ["Chọn một khái niệm chuyên ngành khó nhằn", "Viết lời giải thích tuyệt đối không dùng từ chuyên môn khó hiểu", "Kiểm tra chỗ nào còn lúng túng để tra cứu lại cho tới khi thông suốt"],
    m: 30, df: "Kho", tg: ["feynman", "tu-duy"]
  },
  {
    t: "Nghe trọn vẹn một tập podcast giáo dục hoặc phỏng vấn người giỏi",
    d: "Chọn một cuộc trò chuyện sâu sắc thay vì nghe nhạc giải trí khi đi bộ hoặc làm việc nhà.",
    w: "Tiếp thu kinh nghiệm xương máu nhiều năm của người đi trước chỉ trong một buổi.",
    s: ["Tìm một tập podcast uy tín về tư duy, lịch sử hoặc nghề nghiệp", "Nghe tập trung ở tốc độ bình thường để kịp ngẫm nghĩ", "Ghi lại đúng 1 câu nói hoặc góc nhìn đắt giá nhất vào sổ tay"],
    m: 30, df: "De", tg: ["podcast", "hoc-hoi"]
  },
  {
    t: "Luyện phản xạ ngoại ngữ bằng cách tự độc thoại miêu tả ngày của bạn",
    d: "Nói thành tiếng bằng tiếng Anh hoặc ngoại ngữ đang học về những việc bạn thấy quanh mình.",
    w: "Phá vỡ rào cản dịch thầm trong đầu và biến vốn từ vựng thụ động thành chủ động.",
    s: ["Chọn khung cảnh phòng làm việc hoặc đường đi làm để miêu tả", "Nói thành tiếng liên tục, bí từ nào thì diễn đạt vòng qua từ dễ", "Tra lại chính xác 5 từ vựng bạn bị vấp và đặt câu với chúng"],
    m: 15, df: "Vua", tg: ["ngoai-ngu", "noi"]
  },
  {
    t: "Phân tích phản biện một thông tin gây tranh cãi theo dữ liệu gốc",
    d: "Không vội tin tiêu đề giật gân, tự đi tìm nguồn số liệu ban đầu để kiểm chứng.",
    w: "Rèn luyện tư duy phản biện sắc bén trước thời đại tin giả và thao túng truyền thông.",
    s: ["Chọn một tin tức kinh tế hoặc xã hội nổi bật hôm nay", "Tìm đọc ít nhất 2 nguồn báo cáo hoặc góc nhìn trái chiều", "Ghi nhận đâu là sự kiện thực tế và đâu là ý kiến chủ quan"],
    m: 30, df: "Kho", tg: ["phan-bien", "tu-duy"]
  },
  {
    t: "Học thuộc và hiểu nguồn gốc của 5 thành ngữ hoặc điển tích hay",
    d: "Mở rộng vốn văn hoá tiếng Việt hoặc ngoại ngữ qua những câu nói hàm súc.",
    w: "Làm phong phú chiều sâu ngôn ngữ và khả năng diễn đạt tinh tế.",
    s: ["Tra cứu câu chuyện lịch sử đằng sau 5 thành ngữ bạn hay nghe", "Ghi chú ngữ cảnh sử dụng chính xác của từng câu", "Thử lồng ghép khéo léo một câu vào cuộc trò chuyện hoặc bài viết"],
    m: 15, df: "De", tg: ["ngon-ngu", "van-hoa"]
  },
  {
    t: "Thực hành gõ 10 ngón tốc độ chuẩn không nhìn xuống bàn phím",
    d: "Luyện tập bài tập gõ phím chuẩn ngón tay để nâng tốc độ và độ chính xác.",
    w: "Giúp dòng suy nghĩ chảy thẳng ra văn bản mà không bị khựng vì tìm phím.",
    s: ["Mở một trang luyện gõ phím miễn phí (như Keybr hoặc Monkeytype)", "Đặt ngón tay đúng hàng phím cơ sở và giữ thẳng cổ tay", "Luyện tập nghiêm túc trong 15 phút và ghi nhận tốc độ WPM đạt được"],
    m: 15, df: "De", tg: ["ky-nang-mem", "go-phim"]
  },
  {
    t: "Xem một bài giảng TED Talk có phụ đề song ngữ và ghi chép",
    d: "Khám phá ý tưởng đột phá từ các diễn giả hàng đầu thế giới trong 15-20 phút.",
    w: "Mở rộng thế giới quan đồng thời luyện tai nghe ngoại ngữ chuẩn xác.",
    s: ["Chọn một chủ đề về khoa học, tâm lý hoặc công nghệ trên TED", "Bật phụ đề để vừa nghe vừa nắm chính xác cấu trúc lập luận", "Ghi chú 3 ý tưởng có thể áp dụng vào đời sống của bạn"],
    m: 30, df: "Vua", tg: ["ted-talk", "tieng-anh"]
  },
  {
    t: "Đọc tìm hiểu tiểu sử tóm tắt của một nhân vật lịch sử kiệt xuất",
    d: "Khám phá cách họ vượt qua nghịch cảnh và những quyết định bước ngoặt trong đời.",
    w: "Lịch sử là người thầy vĩ đại nhất giúp ta khiêm nhường và có tầm nhìn dài hạn.",
    s: ["Chọn một nhà khoa học, danh nhân văn hoá hoặc nhà lãnh đạo bạn tò mò", "Đọc về bối cảnh thời đại và thử thách lớn nhất của họ", "Rút ra 1 bài học về phẩm chất nhân cách đáng học hỏi"],
    m: 30, df: "Vua", tg: ["lich-su", "nhan-vat"]
  },
  {
    t: "Tập giải một bài toán logic, câu đố suy luận hoặc ván cờ chiến thuật",
    d: "Kích thích thuỳ trán não bộ bằng cờ vua, Sudoku cấp khó hoặc câu đố tư duy.",
    w: "Duy trì sự sắc bén của trí nhớ làm việc và khả năng tính toán nhiều bước trước.",
    s: ["Mở một bàn cờ, bảng Sudoku hoặc bộ câu đố logic", "Tập trung phân tích các khả năng xảy ra mà không đoán mò", "Xem lại nước đi sai (nếu có) để hiểu lỗ hổng suy luận"],
    m: 30, df: "Vua", tg: ["logic", "tri-nao"]
  },
  {
    t: "Học cách đọc hiểu một biểu đồ tài chính hoặc thống kê cơ bản",
    d: "Tìm hiểu ý nghĩa của các loại biểu đồ cột chồng, phân tán hoặc đường xu hướng và các bẫy thị giác.",
    w: "Tránh bị đánh lừa bởi các đồ thị bóp méo tỷ lệ trên mạng và đọc báo cáo tự tin hơn.",
    s: ["Tìm hiểu 3 lỗi hay gặp khi trình bày số liệu (cắt trục tung, nhầm tỷ lệ)", "Xem một báo cáo thống kê thực tế và tự kiểm tra lại trục số", "Ghi nhớ quy tắc kiểm tra mẫu số trước khi tin vào phần trăm"],
    m: 15, df: "Vua", tg: ["du-lieu", "tu-duy"]
  },
  {
    t: "Thực hành kỹ năng tìm kiếm nâng cao trên Google như nhà nghiên cứu",
    d: "Học và dùng thử các toán tử tìm kiếm chính xác như ngoặc kép, site:, filetype:.",
    w: "Tìm đúng tài liệu chất lượng cao chỉ trong vài giây giữa biển thông tin rác.",
    s: ["Học cách dùng các toán tử: dấu ngoặc kép, dấu trừ loại từ, site:, filetype:pdf", "Thử tìm một tài liệu học thuật hoặc giáo trình chuẩn về ngành bạn", "Lưu lại một tài liệu xịn vừa tìm được vào thư mục học tập"],
    m: 15, df: "De", tg: ["tim-kiem", "ky-nang"]
  },
  {
    t: "Tìm hiểu quy trình sản xuất đằng sau một món đồ quen thuộc hàng ngày",
    d: "Xem tài liệu ngắn về cách người ta làm ra tờ giấy, con chip điện tử hoặc hạt cà phê rang.",
    w: "Nuôi dưỡng trí tò mò khoa học và lòng biết ơn với chuỗi lao động khổng lồ của nhân loại.",
    s: ["Chọn một vật dụng trên bàn làm việc của bạn", "Tìm xem video quy trình sản xuất từ nguyên liệu thô tới thành phẩm", "Kể lại ngắn gọn quy trình thú vị đó cho một người bạn hoặc ghi chú lại"],
    m: 15, df: "De", tg: ["kien-thuc", "to-mo"]
  },
  {
    t: "Tập viết một đoạn tổng hợp quan điểm đa chiều về một vấn đề xã hội",
    d: "Viết ra ít nhất 2 lý lẽ thuyết phục nhất cho cả phe ủng hộ lẫn phe phản đối một chủ đề.",
    w: "Phá vỡ tư duy nhị nguyên trắng-đen và rèn khả năng thấu hiểu đối thủ.",
    s: ["Chọn một chủ đề đang có nhiều tranh luận (ví dụ: làm việc từ xa hoàn toàn)", "Đặt mình vào phe A để viết luận điểm mạnh nhất bảo vệ họ", "Đổi sang phe B và viết công tâm tương tự để thấy bức tranh toàn cảnh"],
    m: 30, df: "Kho", tg: ["tu-duy-da-chieu", "viet"]
  },
  {
    t: "Học một nguyên lý tâm lý học hành vi ứng dụng được ngay",
    d: "Nghiên cứu sâu một hiệu ứng như Hiệu ứng Dunning-Kruger, Ác cảm mất mát hay Thiên kiến xác nhận.",
    w: "Hiểu bản đồ lỗi tư duy bẩm sinh của loài người để ra quyết định sáng suốt hơn.",
    s: ["Đọc định nghĩa và thí nghiệm gốc của một hiệu ứng tâm lý học", "Nhớ lại một lần chính bạn từng mắc phải thiên kiến này trong quá khứ", "Đặt ra một câu hỏi tự kiểm tra để phòng tránh nó lần sau"],
    m: 15, df: "Vua", tg: ["tam-ly-hoc", "ra-quyet-dinh"]
  },
  {
    t: "Thực hành đọc lướt lấy ý nhanh và ghi chú Cornell một chương tài liệu",
    d: "Chia trang vở làm 3 vùng theo phương pháp Cornell để hệ thống hoá kiến thức chuyên sâu.",
    w: "Biến đống ghi chép lan man thành tài liệu ôn tập cực kỳ khoa học.",
    s: ["Kẻ đường chia cột từ khoá bên trái, nội dung chính bên phải và tóm tắt ở đáy", "Đọc tài liệu và ghi ý cô đọng vào cột chính", "Đợi 10 phút sau viết các câu hỏi gợi nhớ vào cột trái và phần tóm tắt"],
    m: 30, df: "Vua", tg: ["cornell", "ghi-chep"]
  },
  {
    t: "Tìm hiểu bản đồ địa lý và văn hoá đặc trưng của một quốc gia xa lạ",
    d: "Khám phá vị trí, ngôn ngữ, ẩm thực và một nét lịch sử độc đáo của một đất nước ít nghe tới.",
    w: "Xoá bỏ góc nhìn hạn hẹp và làm giàu vốn hiểu biết địa chính trị, văn hoá thế giới.",
    s: ["Nhắm mắt chọn ngẫu nhiên một quốc gia trên bản đồ thế giới", "Tìm hiểu thủ đô, địa hình, tôn giáo chính và món ăn đặc sản", "Xem vài bức ảnh đường phố thực tế của quốc gia đó"],
    m: 15, df: "De", tg: ["dia-ly", "van-hoa"]
  },
  {
    t: "Làm quen với một khái niệm công nghệ mới đang định hình tương lai",
    d: "Đọc bài giải thích cơ chế hoạt động thực chất của một công nghệ (như AI, bán dẫn, năng lượng sạch).",
    w: "Hiểu bản chất thay vì chỉ nghe theo tin đồn thời thượng.",
    s: ["Chọn một thuật ngữ công nghệ bạn hay nghe nhưng chưa hiểu rõ nguyên lý", "Tìm tài liệu giải thích trực quan dành cho người không chuyên", "Viết lại nguyên lý cốt lõi của công nghệ đó trong 3 dòng"],
    m: 30, df: "Vua", tg: ["cong-nghe", "tuong-lai"]
  },
  {
    t: "Ôn lại kiến thức nền tảng từng học nhưng đã quên từ thời phổ thông/đại học",
    d: "Xem lại một định luật vật lý, nguyên lý kinh tế hay phép tính xác suất cơ bản.",
    w: "Nhiều bài toán cuộc sống thực tế được giải quyết gọn ghẽ nhờ kiến thức nền tảng vững.",
    s: ["Chọn một khái niệm quen tên như Lãi kép, Xác suất điều kiện hoặc Nhiệt động lực học", "Xem một video giải thích trực quan lại nguyên lý đó", "Tìm một ví dụ ứng dụng thực tế trong đời sống hiện đại"],
    m: 15, df: "De", tg: ["nen-tang", "khoa-hoc"]
  },
  {
    t: "Tập sử dụng một công cụ phần mềm mới phục vụ công việc",
    d: "Dành thời gian học căn bản một ứng dụng quản lý dự án, thiết kế hoặc phân tích mới.",
    w: "Tăng độ linh hoạt nghề nghiệp và luôn có lợi thế công cụ trong tập thể.",
    s: ["Chọn một công cụ phổ biến trong ngành bạn đang chưa rành", "Làm theo bài hướng dẫn khởi đầu tạo một sản phẩm nhỏ hoàn chỉnh", "Lưu lại các thao tác chính để dùng cho dự án sắp tới"],
    m: 60, df: "Kho", tg: ["phan-mem", "ky-nang-nghe"]
  },
  {
    t: "Luyện nghe chép chính tả một đoạn audio ngắn bằng ngoại ngữ",
    d: "Nghe từng câu ngắn khoảng 1 phút và chép lại chính xác từng từ kể cả giới từ, số nhiều.",
    w: "Rèn đôi tai tinh nhạy với âm nối, âm đuôi và phát hiện ngay điểm mù ngữ pháp.",
    s: ["Chọn đoạn audio hội thoại hoặc tin tức dài khoảng 60 giây có transcript", "Nghe lặp lại từng câu và tự gõ ra giấy/máy không nhìn chữ", "So sánh với bản gốc, tô đỏ lỗi sai và nghe nhại lại giọng đọc"],
    m: 30, df: "Kho", tg: ["nghe-chep", "ngoai-ngu"]
  },
  {
    t: "Tạo bộ thẻ ghi nhớ (Flashcard) cho những kiến thức dễ quên nhất",
    d: "Áp dụng lặp lại ngắt quãng (Spaced Repetition) cho 15 từ vựng hoặc công thức quan trọng.",
    w: "Khắc sâu thông tin vào trí nhớ dài hạn thay vì học vẹt hôm trước hôm sau quên.",
    s: ["Chọn 15 kiến thức mới cần ghi nhớ lâu dài", "Tạo thẻ hai mặt (một mặt câu hỏi/gợi ý, mặt kia là đáp án + ví dụ)", "Tự kiểm tra qua lại 2 lượt và đánh dấu các thẻ bị sai"],
    m: 30, df: "Vua", tg: ["flashcard", "tri-nho"]
  },
  {
    t: "Đọc hiểu một báo cáo ngành hoặc xu hướng thị trường mới nhất",
    d: "Tìm đọc bản báo cáo tổng quan năm nay về lĩnh vực bạn đang làm việc.",
    w: "Nắm bắt dòng chảy dịch chuyển của thị trường để định hướng phát triển kỹ năng đúng chỗ.",
    s: ["Tìm báo cáo từ một tổ chức nghiên cứu hoặc công ty tư vấn uy tín", "Đọc phần Tóm tắt điều hành và các biểu đồ xu hướng chính", "Rút ra 2 cơ hội và 1 rủi ro cho công việc của bạn trong năm tới"],
    m: 60, df: "Kho", tg: ["thi-truong", "chien-luoc"]
  },
  {
    t: "Tìm hiểu một quy tắc thiết kế thị giác cơ bản để trình bày đẹp hơn",
    d: "Học về phân cấp thị giác, khoảng trắng hoặc nguyên tắc căn lề trong slide và tài liệu.",
    w: "Tài liệu đẹp giúp ý tưởng của bạn được đón nhận nghiêm túc và thuyết phục hơn.",
    s: ["Xem hướng dẫn ngắn về 4 nguyên lý: Tương phản, Lặp lại, Căn thẳng, Gần gũi", "Mở một bản thuyết trình hoặc CV cũ của bạn lên soi lỗi", "Chỉnh sửa ngay lại bố cục của một trang cho thoáng và rõ trọng tâm"],
    m: 30, df: "Vua", tg: ["thiet-ke", "slide"]
  },
  {
    t: "Thực hành kỹ năng đặt câu hỏi gốc rễ (5 Whys) cho một vấn đề hiện tại",
    d: "Hỏi 'Tại sao' liên tiếp 5 lần để truy tận gốc nguyên nhân của một trục trặc.",
    w: "Tránh chữa cháy phần ngọn và giải quyết vấn đề một lần cho xong.",
    s: ["Viết ra một vấn đề lặp lại bạn đang gặp (ví dụ: hay trễ deadline)", "Hỏi Tại sao 5 tầng liên tiếp, mỗi tầng đào sâu hơn vào hệ thống", "Đưa ra biện pháp sửa ngay ở nguyên nhân tầng thứ 5"],
    m: 15, df: "Vua", tg: ["5-whys", "giai-quyet-van-de"]
  },
  {
    t: "Học cách sơ cứu cơ bản đúng chuẩn y khoa cho tình huống thường gặp",
    d: "Tìm hiểu kiến thức chuẩn về xử lý hóc dị vật (Heimlich), bỏng nhiệt hoặc say nắng.",
    w: "Kiến thức sinh tồn vô giá có thể cứu mạng người thân trong khoảnh khắc sinh tử.",
    s: ["Xem video hướng dẫn từ bệnh viện hoặc hội chữ thập đỏ uy tín", "Ghi nhớ các bước tuyệt đối không được làm sai (như bôi kem đánh răng lên vết bỏng)", "Tập mô phỏng động tác tay đúng vị trí an toàn"],
    m: 15, df: "De", tg: ["so-cuu", "sinh-ton"]
  },
  {
    t: "Khám phá một trường phái triết học cổ đại hoặc hiện đại",
    d: "Đọc tổng quan về Chủ nghĩa Khắc kỷ (Stoicism), Hiện sinh hay Đạo gia.",
    w: "Triết học thực hành cho ta điểm tựa tinh thần vững chắc giữa giông bão cuộc đời.",
    s: ["Chọn một trường phái triết học bạn muốn tìm hiểu", "Đọc 3 luận điểm cốt lõi nhất của trường phái đó về hạnh phúc và nghịch cảnh", "Chọn một triết lý áp dụng thử vào cách xử lý sự việc hôm nay"],
    m: 30, df: "Vua", tg: ["triet-hoc", "tu-duy"]
  },
  {
    t: "Tập viết tóm tắt một cuốn sách từng đọc chỉ trong đúng 5 câu",
    d: "Cô đọng toàn bộ linh hồn của một cuốn sách dày thành 5 câu súc tích nhất.",
    w: "Ép bộ não chưng cất tinh tuý và loại bỏ mọi chi tiết rườm rà.",
    s: ["Chọn một cuốn sách bạn yêu thích và nhớ rõ nội dung", "Viết nháp toàn bộ thông điệp chính rồi cắt gọt xuống còn đúng 5 câu", "Đọc lại xem người chưa từng đọc sách có hiểu ý tưởng lớn không"],
    m: 15, df: "Vua", tg: ["tom-tat", "doc-sach"]
  },
  {
    t: "Học đọc vị ngôn ngữ cơ thể và tín hiệu phi ngôn từ cơ bản",
    d: "Tìm hiểu ý nghĩa chân thật của ánh mắt, hướng bàn chân và cử chỉ tay khi giao tiếp.",
    w: "Hiểu đúng cảm xúc thật đằng sau lời nói xã giao của người đối diện.",
    s: ["Đọc tài liệu tâm lý học hành vi uy tín về biểu cảm khuôn mặt và tư thế", "Quan sát thực tế (nhưng lịch sự) trong cuộc họp hoặc quán cà phê", "Ghi chú 3 dấu hiệu cho thấy người nghe đang hứng thú hoặc muốn kết thúc"],
    m: 15, df: "De", tg: ["ngon-ngu-co-the", "quan-sat"]
  },
  {
    t: "Nghiên cứu mô hình kinh doanh của một thương hiệu bạn hay sử dụng",
    d: "Phân tích xem họ kiếm tiền thực sự từ đâu, giữ chân khách bằng cách nào và chi phí lớn nhất là gì.",
    w: "Phát triển tư duy kinh doanh sắc sảo ngay từ trải nghiệm tiêu dùng hàng ngày.",
    s: ["Chọn một quán cà phê chuỗi, ứng dụng công nghệ hoặc hãng bán lẻ quen thuộc", "Vẽ sơ đồ 3 khối: Khách hàng mục tiêu - Giá trị mang lại - Cách thu tiền", "Tìm ra điểm thông minh nhất khiến khách hàng quay lại nhiều lần"],
    m: 30, df: "Kho", tg: ["kinh-doanh", "phan-tich"]
  },
  {
    t: "Luyện tập tư duy xác suất trong dự đoán sự việc hàng ngày",
    d: "Thay vì nói 'chắc chắn' hay 'không đời nào', tập ước lượng tỷ lệ phần trăm khả năng xảy ra.",
    w: "Giảm sự tự tin thái quá và giúp bạn chuẩn bị phương án dự phòng hợp lý.",
    s: ["Chọn 3 sự việc sắp tới trong tuần (tiến độ dự án, thời tiết, lịch hẹn)", "Gán xác suất phần trăm thực tế cho mỗi kịch bản", "Xác định phương án ứng phó cho kịch bản phụ có xác suất trên 20%"],
    m: 15, df: "Vua", tg: ["xac-suat", "ra-quyet-dinh"]
  },
  {
    t: "Tìm hiểu một kỳ quan kiến trúc hoặc kiệt tác hội hoạ kinh điển",
    d: "Xem phân tích chi tiết ẩn ý lịch sử và kỹ thuật tạo hình đằng sau một tác phẩm nổi tiếng.",
    w: "Nâng cao gu thẩm mỹ và cảm nhận sâu sắc hơn vẻ đẹp của văn minh nhân loại.",
    s: ["Chọn một bức tranh (như Đêm đầy sao) hoặc công trình kiến trúc nổi tiếng", "Tìm đọc hoặc xem video giải mã bố cục, ánh sáng và câu chuyện tác giả", "Quan sát lại chi tiết tác phẩm ở độ phân giải cao"],
    m: 15, df: "De", tg: ["nghe-thuat", "tham-my"]
  },
  {
    t: "Học cách viết một câu lệnh hoặc quy trình làm việc rõ ràng cho AI/cộng sự",
    d: "Thiết kế cấu trúc giao việc chuẩn gồm: Bối cảnh - Vai trò - Yêu cầu - Định dạng - Ràng buộc.",
    w: "Chất lượng câu trả lời và kết quả công việc phụ thuộc trực tiếp vào độ rõ của yêu cầu.",
    s: ["Lấy một yêu cầu bạn thường giao bị sai ý", "Viết lại theo cấu trúc 5 thành phần chuẩn rõ ràng, có ví dụ mẫu", "Thử nghiệm chạy lại và so sánh chất lượng kết quả trước và sau"],
    m: 15, df: "De", tg: ["prompt", "giao-viec"]
  },
  {
    t: "Thực hành đọc một chương sách chuyên ngành khó bằng bản gốc tiếng Anh",
    d: "Vượt qua sự ngại đọc tài liệu ngoại ngữ bằng cách kết hợp đọc ngữ cảnh và từ điển Anh-Anh.",
    w: "Mở toang cánh cửa tiếp cận nguồn tri thức cập nhật sớm nhất thế giới.",
    s: ["Chọn một chương ngắn sách hoặc tài liệu gốc đúng chuyên môn của bạn", "Đọc hết một đoạn mới tra từ khoá cốt lõi thay vì dừng tra từng chữ", "Ghi chú 10 thuật ngữ chuyên ngành đắt giá nhất trong chương"],
    m: 60, df: "HuyenThoai", tg: ["tieng-anh", "chuyen-mon"]
  },
  {
    t: "Tìm hiểu cách thức hoạt động của một cơ quan quan trọng trong cơ thể",
    d: "Đọc kiến thức sinh học trực quan về hệ tiêu hoá, nhịp tim hoặc cơ chế trí nhớ của não.",
    w: "Hiểu ngôi nhà cơ thể mình đang ở giúp bạn biết cách chăm sóc khoa học hơn.",
    s: ["Chọn một chủ đề sinh học (như cách hệ miễn dịch chống virus hoặc giấc ngủ REM)", "Xem video mô phỏng 3D giải thích sinh động", "Ghi nhớ một thói quen xấu gây hại trực tiếp cho cơ quan đó để tránh"],
    m: 15, df: "De", tg: ["sinh-hoc", "suc-khoe"]
  },
  {
    t: "Thực hiện bài tập phân tích Ma trận Quyết định cho một lựa chọn khó",
    d: "Lập bảng chấm điểm có trọng số các tiêu chí cho một quyết định bạn đang phân vân.",
    w: "Đưa cảm xúc lộn xộn thành con số minh bạch để nhìn rõ lựa chọn tối ưu.",
    s: ["Liệt kê các phương án đang cân nhắc (chuyển việc, mua máy, chọn khoá học)", "Đặt 4 tiêu chí quan trọng nhất kèm trọng số từ 1 đến 5", "Chấm điểm công tâm từng phương án và cộng tổng điểm"],
    m: 30, df: "Kho", tg: ["ra-quyet-dinh", "phan-tich"]
  },
  {
    t: "Học cách phân biệt 5 lỗi ngụy biện logic hay gặp trong tranh luận",
    d: "Tìm hiểu các ngụy biện kinh điển như Công kích cá nhân, Người rơm hay Trượt dốc.",
    w: "Giúp bạn tranh luận văn minh dựa trên lý lẽ và không bị dắt mũi bởi nguỵ biện.",
    s: ["Đọc định nghĩa và ví dụ của 5 lỗi nguỵ biện phổ biến", "Thử tìm xem các bình luận tranh cãi trên mạng đang mắc lỗi nào", "Kiểm tra lại xem mình có vô tình dùng lỗi nào khi cãi nhau gần đây không"],
    m: 15, df: "Vua", tg: ["logic", "tranh-luan"]
  },
  {
    t: "Tìm hiểu một nét văn hoá lịch sử đặc sắc ngay tại địa phương bạn sống",
    d: "Đọc về nguồn gốc tên đường, di tích cổ hoặc làng nghề truyền thống trong thành phố bạn.",
    w: "Tạo sợi dây gắn kết sâu sắc và niềm tự hào với mảnh đất mình đang sinh sống.",
    s: ["Chọn tên một con đường lớn bạn đi qua hàng ngày nhưng chưa rõ tiểu sử", "Tìm đọc câu chuyện lịch sử về nhân vật hoặc sự kiện gắn với tên đó", "Chia sẻ lại mẩu chuyện thú vị đó với người thân trong bữa cơm"],
    m: 15, df: "De", tg: ["lich-su-dia-phuong", "van-hoa"]
  },
  {
    t: "Rèn luyện trí nhớ bằng phương pháp Cung điện Ký ức (Memory Palace)",
    d: "Gắn 10 món đồ hoặc ý tưởng cần nhớ vào 10 vị trí quen thuộc trong ngôi nhà của bạn.",
    w: "Khai thác thế mạnh ghi nhớ không gian bẩm sinh của não người để nhớ chuỗi thông tin dài.",
    s: ["Chọn lộ trình đi từ cổng vào tới phòng ngủ của bạn với 10 điểm mốc", "Hình dung những hình ảnh kỳ quặc, sống động gắn từng từ cần nhớ vào từng điểm", "Nhắm mắt đi lại một lượt trong nhà và đọc vanh vách danh sách từ cuối lên đầu"],
    m: 30, df: "Kho", tg: ["tri-nho", "ky-thuat-hoc"]
  },
  {
    t: "Xem một bộ phim tài liệu ngắn về thiên nhiên, vũ trụ hoặc khoa học",
    d: "Dành buổi tối thưởng thức phim tài liệu chất lượng cao thay cho phim giải trí thuần tuý.",
    w: "Khơi gợi cảm giác choáng ngợp kỳ vĩ và làm giàu hiểu biết về thế giới tự nhiên.",
    s: ["Chọn một tập phim tài liệu thiên nhiên hoặc vũ trụ uy tín", "Tắt đèn vừa đủ và xem tập trung toàn màn hình", "Ghi lại một sự thật tự nhiên khiến bạn kinh ngạc nhất"],
    m: 60, df: "De", tg: ["phim-tai-lieu", "thien-nhien"]
  },
  {
    t: "Tập đọc bản đồ sao hoặc nhận diện 3 chòm sao và các pha mặt trăng",
    d: "Tìm hiểu thiên văn học cơ bản để nhận biết các thiên thể sáng trên bầu trời đêm.",
    w: "Kết nối tâm trí với bầu trời rộng lớn và nuôi dưỡng tâm hồn khoa học lãng mạn.",
    s: ["Tải hoặc mở bản đồ bầu trời theo vị trí của bạn", "Tìm hiểu cách xác định hướng Bắc qua sao Bắc Đẩu hoặc chòm Thợ Săn", "Ra ngoài trời tối quan sát trực tiếp mặt trăng và các ngôi sao sáng"],
    m: 15, df: "De", tg: ["thien-van", "kham-pha"]
  },
  {
    t: "Phân tích cấu trúc thành công của một bài viết hoặc video viral chất lượng",
    d: "Mổ xẻ câu mở đầu (hook), nhịp giữ chân, cách kể chuyện và thông điệp kết bài.",
    w: "Học tư duy người sáng tạo nội dung để áp dụng vào cách truyền đạt ý tưởng của bạn.",
    s: ["Chọn một bài viết hay video giáo dục bạn thấy rất cuốn hút", "Ghi lại xem 5 giây đầu tiên họ đã nói gì khiến bạn dừng lại xem", "Vẽ sơ đồ 3 phần nội dung của tác phẩm đó"],
    m: 30, df: "Vua", tg: ["content", "phan-tich"]
  },
  {
    t: "Học cách nhận biết các loài cây xanh quen thuộc xung quanh khu phố",
    d: "Tra cứu tên khoa học, đặc tính và công dụng của 5 loại cây bạn gặp mỗi ngày.",
    w: "Chuyển thế giới thực vật mờ nhạt xung quanh thành những người bạn có tên tuổi rõ ràng.",
    s: ["Chụp ảnh lá hoặc hoa của 5 cây dọc đường đi bộ", "Tra cứu tên và đặc điểm sinh trưởng của từng loài", "Thử gọi đúng tên chúng khi đi ngang qua vào cuối ngày"],
    m: 15, df: "De", tg: ["thien-nhien", "quan-sat"]
  },
  {
    t: "Thực hành lập luận đảo ngược (Inversion Thinking) cho mục tiêu lớn",
    d: "Thay vì chỉ hỏi 'Làm sao để thành công?', hãy liệt kê mọi cách chắc chắn dẫn đến thất bại để né tránh.",
    w: "Tư duy đảo ngược giúp nhìn thấy ngay các điểm mù rủi ro chết người bị bỏ sót.",
    s: ["Viết ra một mục tiêu quan trọng trong năm nay", "Liệt kê 5 thói quen chắc chắn phá huỷ mục tiêu này", "Biến từng điều đó thành quy tắc cấm kỵ tuyệt đối phải tránh"],
    m: 15, df: "Vua", tg: ["tu-duy-nguoc", "chien-luoc"]
  },
  {
    t: "Tập tóm tắt một báo cáo dài thành bảng điều hành ngắn gọn một trang",
    d: "Thử thách chuyển một tài liệu nhiều chữ thành bản tóm tắt trực quan cho sếp hoặc khách hàng.",
    w: "Kỹ năng tổng hợp súc tích là năng lực vàng giúp bạn nổi bật ở mọi cấp bậc quản lý.",
    s: ["Chọn một tài liệu dài tối thiểu 5 trang", "Rút trích đúng 3 thông điệp chính, số liệu minh hoạ và đề xuất hành động", "Trình bày vừa vặn trong một trang giấy sạch sẽ, dễ quét mắt"],
    m: 60, df: "Kho", tg: ["tong-hop", "cong-so"]
  },
  {
    t: "Tìm hiểu một nét văn hoá ẩm thực truyền thống và ý nghĩa lịch sử của nó",
    d: "Khám phá câu chuyện phía sau một món ăn vùng miền hoặc nghi lễ thưởng trà.",
    w: "Thưởng thức món ăn bằng cả kiến thức lịch sử giúp trải nghiệm vị giác sâu sắc hơn.",
    s: ["Chọn một món ăn cổ truyền Việt Nam hoặc thế giới bạn yêu thích", "Tìm hiểu nguồn gốc vùng đất, nguyên liệu bí quyết và ý nghĩa văn hoá", "Chia sẻ lại câu chuyện thú vị này khi đi ăn cùng bạn bè"],
    m: 15, df: "De", tg: ["am-thuc", "van-hoa"]
  },
  {
    t: "Học cách đọc hợp đồng và các điều khoản pháp lý thường gặp",
    d: "Tìm hiểu những điều khoản bẫy hay gặp trong hợp đồng thuê nhà, lao động hoặc vay tín dụng.",
    w: "Tự bảo vệ quyền lợi hợp pháp của mình trước khi đặt bút ký bất cứ giấy tờ nào.",
    s: ["Tìm hiểu ý nghĩa của điều khoản phạt vi phạm, chấm dứt hợp đồng và bất khả kháng", "Đọc lại một hợp đồng cũ bạn từng ký để đối chiếu", "Ghi chú 5 điểm bắt buộc phải kiểm tra kỹ trong lần ký tới"],
    m: 30, df: "Kho", tg: ["phap-ly", "tu-bao-ve"]
  },
  {
    t: "Luyện tập bài kiểm tra kiến thức tổng quát hoặc từ vựng nâng cao",
    d: "Thử thách bản thân với một bộ câu hỏi kiến thức liên ngành hoặc bài test trình độ.",
    w: "Đo lường khách quan vốn kiến thức hiện tại và phát hiện mảng tri thức còn trống.",
    s: ["Chọn một bài trắc nghiệm uy tín về lịch sử, địa lý, hoặc ngoại ngữ", "Làm nghiêm túc không tra mạng trong quá trình trả lời", "Xem lại toàn bộ giải thích cho những câu trả lời sai"],
    m: 15, df: "De", tg: ["kiem-tra", "kien-thuc"]
  },
  {
    t: "Thực hành kỹ năng viết kịch bản giải quyết tình huống khẩn cấp giả định",
    d: "Chơi trò chơi trí tuệ 'Nếu - Thì' cho 3 rủi ro nghề nghiệp hoặc cuộc sống có thể xảy ra.",
    w: "Xây dựng sự bình tĩnh chủ động; khi biến cố thật xảy ra, não bạn đã có sẵn lối thoát.",
    s: ["Chọn 3 kịch bản (ví dụ: mất điện thoại, dự án trễ tiến độ, mất việc đột ngột)", "Viết ra 3 bước hành động đầu tiên cho từng tình huống", "Kiểm tra xem hôm nay cần chuẩn bị thêm gì để giảm thiệt hại nếu nó xảy ra"],
    m: 30, df: "Vua", tg: ["quan-tri-rui-ro", "tu-duy"]
  },
  {
    t: "Học phương pháp đọc nhanh bỏ thói quen đọc thầm từng chữ trong đầu",
    d: "Dùng bút hoặc ngón tay dẫn mắt di chuyển đều theo cụm từ trên một bài viết.",
    w: "Tăng tốc độ tiếp thu thông tin đáng kể mà vẫn giữ được độ tập trung cao.",
    s: ["Chọn một cuốn sách nhẹ nhàng hoặc bài báo dài", "Dùng đầu bút lướt dưới dòng chữ nhanh hơn tốc độ đọc bình thường một chút", "Luyện tập trong 15 phút và kiểm tra xem bạn nhớ được bao nhiêu ý"],
    m: 15, df: "Vua", tg: ["doc-nhanh", "ky-nang"]
  },
  {
    t: "Nghiên cứu sâu một câu chuyện thất bại của một sản phẩm hoặc công ty lớn",
    d: "Đọc bài phân tích mổ xẻ lý do vì sao một gã khổng lồ từng thống trị lại sụp đổ.",
    w: "Học từ sai lầm đắt giá của người khác là con đường học khôn rẻ nhất.",
    s: ["Chọn một thương hiệu từng nổi tiếng rồi biến mất (như Kodak, Nokia, Blockbuster)", "Tìm hiểu sai lầm chiến lược cốt lõi họ mắc phải trước sự thay đổi thị trường", "Rút ra bài học về sự thích nghi áp dụng cho nghề nghiệp của bạn"],
    m: 30, df: "Vua", tg: ["case-study", "kinh-doanh"]
  },
  {
    t: "Tập tư duy hệ thống bằng cách vẽ vòng lặp nhân quả của một vấn đề",
    d: "Vẽ các mũi tên xem yếu tố nào đang khuếch đại yếu tố nào trong cuộc sống hoặc công việc.",
    w: "Nhìn thấy các điểm đòn bẩy nhỏ có thể tạo ra thay đổi lớn cho toàn bộ hệ thống.",
    s: ["Chọn một vòng lặp (ví dụ: thiếu ngủ -> uống cà phê muộn -> lại khó ngủ)", "Vẽ các mắt xích và mũi tên tác động qua lại trên giấy", "Tìm mắt xích dễ cắt đứt nhất để đảo chiều thành vòng lặp tích cực"],
    m: 30, df: "Kho", tg: ["he-thong", "tu-duy"]
  },
  {
    t: "Tìm hiểu một kỹ năng thủ công hoặc sinh tồn ngoài trời thực tế",
    d: "Học cách thắt 3 nút dây an toàn cơ bản (nút số 8, nút thòng lọng, nút dẹt) bằng dây thật.",
    w: "Kỹ năng thực hành tay chân có ích bất ngờ khi chằng đồ, cắm trại hoặc cứu hộ.",
    s: ["Chuẩn bị một đoạn dây dù hoặc dây giày đủ dài", "Xem hướng dẫn từng bước thắt 3 nút dây phổ biến nhất", "Tự tay thắt đi thắt lại đến khi làm được không cần nhìn mẫu"],
    m: 15, df: "De", tg: ["ky-nang-song", "thuc-hanh"]
  },
  {
    t: "Khám phá một thể loại âm nhạc cổ điển hoặc dân gian chưa từng nghe kỹ",
    d: "Nghe trọn vẹn một bản giao hưởng ngắn hoặc làn điệu dân ca cổ và đọc giới thiệu nhạc cụ.",
    w: "Mở rộng biên độ cảm thụ nghệ thuật và nhận biết tinh hoa nhạc cụ truyền thống.",
    s: ["Chọn một bản nhạc giao hưởng hoặc đàn tranh, sáo trúc kinh điển", "Đọc ngắn gọn hoàn cảnh sáng tác của bản nhạc", "Nhắm mắt nghe tập trung, thử tách âm thanh của từng loại nhạc cụ"],
    m: 30, df: "De", tg: ["am-nhac", "van-hoa"]
  },
  {
    t: "Học cách ước lượng nhanh con số (Fermi Estimation) không cần máy tính",
    d: "Thử ước lượng một con số lớn (ví dụ: số ly cà phê bán ra mỗi ngày ở thành phố bạn) bằng logic chia nhỏ.",
    w: "Rèn tư duy định lượng nhạy bén cực kỳ được trọng dụng trong phỏng vấn và phân tích.",
    s: ["Đặt ra một câu hỏi ước lượng thú vị", "Chia nhỏ thành các giả định hợp lý (dân số, tỷ lệ người uống, tần suất)", "Tự nhân nhẩm ra khoảng ước lượng hợp lý và kiểm chứng đối chiếu"],
    m: 15, df: "Kho", tg: ["toan-tu-duy", "uoc-luong"]
  },
  {
    t: "Hoàn thành một khoá học mini hoặc chuỗi video chuyên đề trọn vẹn từ đầu tới cuối",
    d: "Chọn một playlist hướng dẫn ngắn khoảng 45-60 phút và học liền mạch tới bài cuối cùng.",
    w: "Chấm dứt thói quen lưu hàng trăm video 'Xem sau' mà không bao giờ học hết trọn bộ.",
    s: ["Mở danh sách video bạn đã lưu từ lâu nhưng chưa xem", "Chọn bộ ngắn nhất thực sự hữu ích cho tuần này", "Xem tập trung, thực hành theo từng bước và đánh dấu hoàn tất toàn bộ"],
    m: 60, df: "HuyenThoai", tg: ["hoan-thanh", "hoc-tap"]
  },
  {
    t: "Tìm hiểu ý nghĩa tên gọi và cấu trúc của một hệ thống phân loại khoa học",
    d: "Khám phá bảng tuần hoàn hoá học thu gọn, các tầng khí quyển hoặc phân loại đám mây.",
    w: "Giúp nhìn thiên nhiên bằng con mắt hiểu biết sâu sắc đầy thú vị.",
    s: ["Chọn chủ đề các loại mây và dấu hiệu dự báo thời tiết", "Xem ảnh phân biệt tầng mây tích, mây vũ tích, mây ti", "Ngước nhìn bầu trời hôm nay và thử gọi đúng tên loại mây đang thấy"],
    m: 15, df: "De", tg: ["khoa-hoc", "thien-nhien"]
  },
  {
    t: "Tập tóm tắt và phản biện lại chính bài viết hoặc báo cáo cũ của mình",
    d: "Đọc lại một sản phẩm trí tuệ bạn làm cách đây 1 năm bằng con mắt khắt khe của hiện tại.",
    w: "Nhìn rõ tốc độ trưởng thành của bản thân và thấy ngay những điểm có thể nâng cấp.",
    s: ["Tìm lại một bài viết, bài thuyết trình hoặc code cũ từ năm trước", "Chỉ ra 3 điểm non nớt hoặc thiếu chặt chẽ nhất lúc đó", "Viết lại một đoạn mở đầu mới sắc bén hơn hẳn phiên bản cũ"],
    m: 30, df: "Vua", tg: ["tu-danh-gia", "nang-cap"]
  },
  {
    t: "Tìm hiểu nguyên lý hoạt động cơ bản của nền kinh tế vĩ mô",
    d: "Đọc giải thích dễ hiểu về mối quan hệ giữa lạm phát, lãi suất ngân hàng và tỷ giá.",
    w: "Hiểu những tin tức kinh tế ảnh hưởng trực tiếp tới tiền lương và giá cả hàng hoá bạn mua.",
    s: ["Xem một video minh hoạ về cách ngân hàng trung ương điều chỉnh lãi suất", "Hiểu vì sao tăng lãi suất giúp kiềm chế lạm phát nhưng làm chậm tăng trưởng", "Liên hệ xem giai đoạn hiện tại đang ở pha nào của chu kỳ"],
    m: 30, df: "Kho", tg: ["kinh-te", "tai-chinh"]
  },
  {
    t: "Luyện tập nhận diện và sửa các lỗi chính tả, ngữ pháp tiếng Việt hay nhầm",
    d: "Kiểm tra lại các cặp từ dễ sai như 'sát nhập/sáp nhập', 'bàng quang/bàng quan', dấu hỏi ngã.",
    w: "Văn bản sạch lỗi chính tả thể hiện sự tôn trọng người đọc và trình độ học vấn chỉn chu.",
    s: ["Đọc danh sách 15 cặp từ tiếng Việt dễ dùng sai phổ biến nhất", "Kiểm tra xem chính bạn có đang nhầm từ nào trong số đó không", "Soát lại một vài tin nhắn hay bài đăng gần nhất để chỉnh sửa"],
    m: 15, df: "De", tg: ["tieng-viet", "chinh-ta"]
  },
  {
    t: "Học cách đọc nhãn thông tin dinh dưỡng (Nutrition Facts) chính xác",
    d: "Biết cách soi lượng đường ẩn, chất béo bão hoà, khẩu phần (serving size) trên bao bì.",
    w: "Tránh bẫy quảng cáo 'ít béo', 'tự nhiên' của ngành công nghiệp thực phẩm.",
    s: ["Lấy 3 gói đồ ăn hoặc chai nước uống trong bếp ra soi bảng thành phần", "Kiểm tra mục Đường (Sugars) và thứ tự thành phần đứng đầu danh sách", "So sánh và loại bớt món có phụ gia đường ẩn cao bất thường"],
    m: 15, df: "De", tg: ["dinh-duong", "thong-minh"]
  },
  {
    t: "Thực hành lập cấu trúc cây vấn đề (Issue Tree) chia nhỏ bài toán hóc búa",
    d: "Áp dụng nguyên tắc MECE (Không trùng lặp - Không bỏ sót) của các công ty tư vấn hàng đầu.",
    w: "Giúp bạn giải quyết những bài toán rối mù một cách có hệ thống và toàn diện.",
    s: ["Viết câu hỏi chính ở gốc cây (ví dụ: Làm sao tăng thu nhập thêm 20%?)", "Chia làm 2 nhánh độc lập hoàn toàn (Tăng nguồn thu vs Giảm chi phí/nâng giá trị)", "Tiếp tục chẻ nhỏ từng nhánh thành các hành động cụ thể"],
    m: 30, df: "Kho", tg: ["mece", "tu-duy"]
  },
  {
    t: "Đọc một bài thơ hay hoặc trích đoạn văn học kinh điển và phân tích cái đẹp",
    d: "Thưởng thức chậm rãi từng nhịp điệu, hình ảnh ẩn dụ trong một tác phẩm văn chương.",
    w: "Bồi đắp chiều sâu tâm hồn, ngôn từ giàu hình ảnh giữa cuộc sống số khô khan.",
    s: ["Chọn một bài thơ hoặc tản văn nổi tiếng của tác giả bạn quý mến", "Đọc thầm một lượt rồi đọc thành tiếng để cảm nhận nhạc điệu", "Ghi lại câu thơ khiến bạn rung động nhất kèm lý do"],
    m: 15, df: "De", tg: ["van-hoc", "cam-thu"]
  },
  {
    t: "Tìm hiểu một nghề nghiệp hoàn toàn khác biệt với ngành của bạn",
    d: "Xem nhật ký một ngày làm việc thực tế của thợ làm đồng hồ, kiểm soát viên không lưu hay bác sĩ cấp cứu.",
    w: "Tăng sự thấu cảm xã hội và nảy sinh những ý tưởng giao thoa liên ngành độc đáo.",
    s: ["Chọn một nghề nghiệp thú vị bạn chưa từng tiếp xúc", "Tìm đọc bài phỏng vấn hoặc xem vlog 'Một ngày làm...' của người trong nghề", "Ghi nhận khó khăn đặc thù và kỹ năng hay nhất họ dùng"],
    m: 15, df: "De", tg: ["nghe-nghiep", "kham-pha"]
  },
  {
    t: "Thực hành kỹ năng đọc hiểu bản đồ giấy hoặc định hướng không dùng GPS",
    d: "Thử tìm đường đi tới một quán cà phê hoặc điểm hẹn mới bằng cách xem trước tuyến đường và tự nhớ mốc.",
    w: "Kích hoạt vùng hồi hải mã của não bộ thay vì lệ thuộc hoàn toàn vào chỉ đường tự động.",
    s: ["Xem bản đồ trước khi khởi hành và nhớ 4 điểm rẽ chính cùng tên đường", "Tắt màn hình chỉ đường và tự quan sát biển chỉ dẫn thực tế trên phố", "Kiểm tra lại khi tới nơi xem bạn đi đúng không"],
    m: 30, df: "Vua", tg: ["dinh-huong", "tri-nao"]
  },
  {
    t: "Học cách phát hiện và tránh các chiêu trò lừa đảo công nghệ cao mới nhất",
    d: "Cập nhật kiến thức về giả mạo giọng nói AI, link độc hại, giả danh cơ quan chức năng.",
    w: "Tự trang bị lá chắn nhận thức cho bản thân và chia sẻ kịp thời bảo vệ cha mẹ lớn tuổi.",
    s: ["Đọc cảnh báo an toàn thông tin mới nhất từ cơ quan an ninh mạng", "Nắm rõ 3 dấu hiệu nhận diện cuộc gọi hoặc tin nhắn giả mạo", "Gọi nhắc bố mẹ hoặc người thân về các kịch bản lừa đảo phổ biến"],
    m: 15, df: "De", tg: ["an-toan-mang", "gia-dinh"]
  },
  {
    t: "Tập xây dựng một mô hình giả thuyết và tự kiểm chứng trong ngày",
    d: "Áp dụng phương pháp khoa học vào đời thường: đặt giả thuyết về thói quen và đo thử kết quả.",
    w: "Biến việc cải thiện bản thân thành cuộc thí nghiệm thú vị dựa trên bằng chứng thực tế.",
    s: ["Đặt giả thuyết (ví dụ: Nếu đi bộ 10 phút sau ăn trưa thì chiều sẽ không buồn ngủ)", "Thực hiện nghiêm túc thử nghiệm trong hôm nay", "Ghi lại kết quả quan sát thật vào cuối buổi chiều để kết luận"],
    m: 30, df: "Vua", tg: ["khoa-hoc", "thuc-nghiem"]
  },
  {
    t: "Nghiên cứu nguồn gốc và ý nghĩa của một biểu tượng văn hoá cổ đại",
    d: "Tìm hiểu ý nghĩa lịch sử của trống đồng Đông Sơn, hoa văn gốm cổ hoặc chữ viết tượng hình.",
    w: "Kết nối sâu sắc hơn với mạch nguồn văn hoá dân tộc và nhân loại.",
    s: ["Chọn một cổ vật hoặc biểu tượng truyền thống nổi tiếng", "Tìm đọc giải thích của các nhà khảo cổ và lịch sử về từng chi tiết hoa văn", "Lưu lại một hình ảnh sắc nét và chia sẻ hiểu biết mới thú vị này"],
    m: 15, df: "De", tg: ["khao-co", "lich-su"]
  },
  {
    t: "Thực hiện thử thách tự học trọn vẹn một chủ đề khó trong 1 giờ không gián đoạn",
    d: "Chọn một chủ đề trước giờ bạn thấy sợ (lập trình cơ bản, kế toán, chỉnh ảnh) và chinh phục phần mở đầu.",
    w: "Chứng minh cho bản thân thấy mọi kỹ năng đều học được nếu chịu bỏ thời gian tập trung.",
    s: ["Chọn đúng 1 bài học nhập môn có bài tập thực hành cụ thể", "Đặt đồng hồ 60 phút, tắt toàn bộ tin nhắn", "Hoàn thành bài tập thực hành đầu tiên bằng chính tay mình"],
    m: 60, df: "HuyenThoai", tg: ["tu-hoc", "but-pha"]
  },
  {
    t: "Tìm hiểu nguyên lý nhiếp ảnh cơ bản về bố cục một phần ba và ánh sáng",
    d: "Học cách căn đường chân trời, tận dụng ánh sáng giờ vàng để chụp ảnh bằng điện thoại đẹp gấp đôi.",
    w: "Nâng tầm mọi bức ảnh kỷ niệm gia đình, du lịch và sản phẩm công việc.",
    s: ["Bật lưới chia 9 ô (Grid) trong cài đặt camera điện thoại", "Tìm hiểu quy tắc điểm mạnh 1/3 và cách khoá nét đo sáng", "Chụp thử 5 bức ảnh theo bố cục mới và so sánh với cách chụp cũ"],
    m: 15, df: "De", tg: ["nhiep-anh", "ky-nang"]
  },
  {
    t: "Luyện tập dịch xuôi ngược một đoạn tin tức song ngữ ngắn",
    d: "Đọc một bản tin ngắn tiếng Anh, tự dịch sang tiếng Việt tự nhiên rồi đối chiếu với bản dịch báo chuẩn.",
    w: "Cải thiện đồng thời tư duy ngoại ngữ lẫn khả năng hành văn tiếng Việt mượt mà.",
    s: ["Chọn một đoạn tin tức khoảng 150 từ", "Tự dịch sang tiếng Việt sao cho câu văn tự nhiên không bị sượng", "So sánh cách dùng từ với bản dịch chuẩn để học cách chuyển ngữ hay"],
    m: 30, df: "Kho", tg: ["dich-thuat", "ngon-ngu"]
  },
  {
    t: "Tìm hiểu cách thức hoạt động của trí nhớ và giấc ngủ đối với việc học",
    d: "Đọc nghiên cứu về đường cong lãng quên Ebbinghaus và vai trò củng cố ký ức khi ngủ.",
    w: "Giúp bạn học ít hơn nhưng nhớ lâu hơn nhờ thuận theo sinh lý não bộ.",
    s: ["Xem sơ đồ đường cong lãng quên của Ebbinghaus", "Hiểu các mốc ôn tập vàng (sau 1 ngày, 3 ngày, 7 ngày)", "Lập lịch ôn lại ngay một kiến thức quan trọng mới học gần đây"],
    m: 15, df: "De", tg: ["nao-bo", "phuong-phap-hoc"]
  },
  {
    t: "Tập tóm tắt bằng giọng nói bài học lớn nhất của cuốn sách vừa đọc",
    d: "Mở ghi âm điện thoại và trình bày lại nội dung cốt lõi của một cuốn sách trong 3 phút.",
    w: "Kết hợp tổng hợp kiến thức với kỹ năng diễn đạt mạch lạc không cần nhìn giấy.",
    s: ["Chuẩn bị dàn ý 3 ý chính trong đầu trong 2 phút", "Bấm ghi âm và nói mạch lạc như đang giới thiệu sách cho bạn thân", "Nghe lại bản ghi âm để tự sửa các từ ậm ừ và chỗ giải thích lủng củng"],
    m: 15, df: "Vua", tg: ["dien-dat", "tong-hop"]
  },
  {
    t: "Khám phá một lĩnh vực nghệ thuật truyền thống như thư pháp, gốm hoặc tranh dân gian",
    d: "Tìm hiểu quy trình chế tác kỳ công của tranh Đông Hồ, gốm Bát Tràng hoặc thư pháp.",
    w: "Hiểu giá trị bàn tay thủ công tinh xảo và lòng kiên nhẫn của nghệ nhân.",
    s: ["Xem video tài liệu về quá trình hoàn thành một tác phẩm từ khâu làm nguyên liệu", "Tìm hiểu ý nghĩa chúc phúc ẩn chứa trong các bức tranh truyền thống", "Ghi nhớ tên gọi một số dòng sản phẩm tiêu biểu"],
    m: 15, df: "De", tg: ["thu-cong", "van-hoa"]
  },
  {
    t: "Thực hành kỹ thuật 'Steelman' — củng cố lập luận cho quan điểm trái chiều",
    d: "Khi không đồng ý với ai đó, tập diễn đạt lại quan điểm của họ theo cách hợp lý nhất trước khi phản biện.",
    w: "Khác với bẻ cong ý người khác, kỹ thuật này tạo ra sự tôn trọng trí tuệ đỉnh cao.",
    s: ["Nghĩ về một cuộc bất đồng quan điểm gần đây của bạn", "Viết lại lập luận của đối phương sao cho chính họ đọc cũng phải gật gù đồng ý", "Từ phiên bản mạnh nhất đó, tìm điểm giao thoa thực sự"],
    m: 30, df: "Kho", tg: ["steelman", "tranh-bien"]
  },
  {
    t: "Học cách đọc vị cấu trúc một bộ phim điện ảnh kinh điển (Cấu trúc 3 hồi)",
    d: "Phân tích sự kiện mở đầu, bước ngoặt giữa phim và cao trào của một bộ phim bạn yêu thích.",
    w: "Nâng cao khả năng kể chuyện (storytelling) trong thuyết trình và giao tiếp.",
    s: ["Chọn một bộ phim hay ai cũng biết", "Xác định điểm khởi đầu biến cố, điểm thắt nút và điểm chuyển hoá nhân vật", "Thấy được cách kể chuyện lôi cuốn luôn cần xung đột và sự thay đổi"],
    m: 30, df: "Vua", tg: ["storytelling", "dien-anh"]
  },
  {
    t: "Tìm hiểu kiến thức cơ bản về bảo vệ môi trường và dấu chân carbon cá nhân",
    d: "Tính thử lượng phát thải từ thói quen di chuyển, ăn uống và dùng điện hàng ngày.",
    w: "Hiểu tác động thực sự của từng lựa chọn tiêu dùng lên hành tinh.",
    s: ["Tìm hiểu xem hoạt động nào tạo dấu chân carbon lớn bất ngờ (thức ăn thừa, thời trang nhanh)", "Ước lượng thói quen di chuyển và tiêu thụ điện của gia đình", "Chọn một thay đổi thiết thực dễ làm nhất để giảm lãng phí"],
    m: 15, df: "De", tg: ["moi-truong", "song-xanh"]
  },
  {
    t: "Tự thiết kế một bài kiểm tra mini để dạy lại đồng nghiệp hoặc em nhỏ",
    d: "Biến một kỹ năng bạn đã giỏi thành hướng dẫn 5 bước dễ hiểu kèm bài tập nhỏ.",
    w: "Dạy học là cách học sâu sắc nhất giúp củng cố địa vị chuyên môn của bạn.",
    s: ["Chọn một kỹ năng bạn nắm vững nhất", "Viết hướng dẫn 5 bước cho người mới kèm ví dụ minh hoạ", "Gửi chia sẻ cho một người cần hoặc lưu làm tài liệu hướng dẫn chung"],
    m: 30, df: "Kho", tg: ["chia-se", "chuyen-mon"]
  },
  {
    t: "Nghiên cứu sâu một thành tựu y học hoặc phát minh thay đổi lịch sử nhân loại",
    d: "Đọc câu chuyện phát hiện ra Penicillin, vắc xin hoặc điện xoay chiều.",
    w: "Thấy được vai trò của sự quan sát tinh tế và lòng kiên trì trong nghiên cứu khoa học.",
    s: ["Tìm đọc câu chuyện khám phá ra một phát minh lớn", "Chú ý khoảnh khắc bước ngoặt hoặc sự tình cờ được chuẩn bị kỹ", "Suy ngẫm xem cuộc sống hôm nay đã đổi khác nhờ nó thế nào"],
    m: 15, df: "De", tg: ["phat-minh", "khoa-hoc"]
  },
  {
    t: "Luyện tập kỹ năng phân biệt tương quan (Correlation) và nhân quả (Causation)",
    d: "Tìm hiểu tại sao hai sự việc xảy ra cùng lúc chưa chắc cái này gây ra cái kia.",
    w: "Tránh đưa ra kết luận ngớ ngẩn trong công việc phân tích số liệu và tin tức sức khoẻ.",
    s: ["Đọc 3 ví dụ vui về tương quan giả (ví dụ: lượng bán kem tăng cùng số vụ cháy nắng)", "Tìm một câu giật tít báo chí gần đây đánh đồng tương quan thành nguyên nhân", "Tập đặt câu hỏi: Có biến số thứ ba nào đang tác động cả hai không?"],
    m: 15, df: "Vua", tg: ["thong-ke", "tu-duy"]
  },
  {
    t: "Học cách sửa một lỗi vặt phổ biến của thiết bị gia dụng trong nhà",
    d: "Tìm hiểu nguyên lý làm sạch bẫy rác máy giặt, thông tắc nhẹ bồn rửa hoặc chỉnh bản lề tủ lệch.",
    w: "Tự chủ kỹ thuật gia đình giúp tiết kiệm tiền và tự tin xử lý sự cố.",
    s: ["Xem video hướng dẫn kỹ thuật an toàn cho một thiết bị trong nhà", "Chuẩn bị tua vít hoặc dụng cụ vệ sinh phù hợp", "Thực hiện bảo trì nhẹ nhàng (khi đã ngắt điện hoàn toàn)"],
    m: 30, df: "Vua", tg: ["sua-chua", "ky-nang-song"]
  },
  {
    t: "Tập đọc nhanh một bài luận tiếng Anh dài và đặt lại tiêu đề súc tích",
    d: "Đọc bài luận điểm xã hội quốc tế và tóm gọn luận điểm cốt lõi của tác giả.",
    w: "Luyện năng lực nắm bắt linh hồn văn bản học thuật nước ngoài.",
    s: ["Chọn một bài bình luận ngắn trên các tạp chí uy tín quốc tế", "Đọc lướt câu đầu và câu cuối mỗi đoạn để nắm khung sườn", "Đặt một tiêu đề tiếng Việt thật trúng ý cho bài viết đó"],
    m: 30, df: "Kho", tg: ["tieng-anh", "doc-hieu"]
  },
  {
    t: "Tìm hiểu về kiến trúc xanh và cách bố trí thông gió tự nhiên cho nhà ở",
    d: "Học nguyên lý đón gió mát, chắn nắng tây và bố trí cây lọc không khí trong không gian sống.",
    w: "Giảm phụ thuộc điều hoà và tạo môi trường sống thoáng khí tự nhiên.",
    s: ["Đọc nguyên tắc đối lưu không khí trong nhà phố/chung cư", "Kiểm tra hướng nắng gió của phòng bạn hiện tại", "Thử áp dụng mở thông gió chéo vào khung giờ mát trong ngày"],
    m: 15, df: "De", tg: ["kien-truc", "song-xanh"]
  },
  {
    t: "Xây dựng kho từ vựng đắt giá chuyên ngành hoặc văn phong chuyên nghiệp",
    d: "Thu thập 15 cách diễn đạt trang trọng, chính xác thay cho các từ ngữ bình dân mơ hồ.",
    w: "Nâng tầm văn phong báo cáo, email và bài thuyết trình chuyên nghiệp rõ rệt.",
    s: ["Xem lại những từ mình hay dùng lặp đi lặp lại trong email", "Tìm những động từ mạnh và thuật ngữ chuẩn xác thay thế", "Áp dụng ngay vào một văn bản gửi đi trong ngày"],
    m: 15, df: "Vua", tg: ["tu-vung", "viet-lach"]
  },
  {
    t: "Thực hành kỹ thuật 'Pre-mortem' dự đoán thất bại trước khi bắt đầu dự án",
    d: "Giả sử dự án sắp tới thất bại thảm hại sau 6 tháng, hãy viết ra báo cáo giải phẫu nguyên nhân.",
    w: "Giúp đội nhóm dũng cảm nói thật về rủi ro ngay từ lúc còn kịp sửa đổi kế hoạch.",
    s: ["Chọn một kế hoạch hoặc dự án bạn sắp khởi động", "Viết 5 lý do khả dĩ nhất khiến nó đổ vỡ hoàn toàn", "Thiết lập biện pháp phòng ngừa cho 2 lý do nghiêm trọng nhất"],
    m: 30, df: "Kho", tg: ["pre-mortem", "quan-tri"]
  },
  {
    t: "Tìm hiểu cách thức hoạt động của một loại nhạc cụ truyền thống hay giao hưởng",
    d: "Xem cấu tạo tạo âm thanh và kỹ thuật chơi điêu luyện của đàn bầu, cello hoặc kèn saxophone.",
    w: "Mở rộng hiểu biết âm nhạc và trân trọng tinh hoa chế tác nhạc cụ.",
    s: ["Chọn một nhạc cụ bạn thích âm sắc nhất", "Xem video cận cảnh nghệ sĩ biểu diễn và giải thích cách tạo nốt", "Nghe một bản độc tấu nổi tiếng của nhạc cụ đó"],
    m: 15, df: "De", tg: ["nhac-cu", "am-nhac"]
  },
  {
    t: "Hoàn thành một bài tập tư duy sáng tạo liên kết hai khái niệm không liên quan",
    d: "Lấy ngẫu nhiên 2 danh từ hoàn toàn xa lạ (ví dụ: Đồng hồ và Rừng cây) để nghĩ ra 3 ý tưởng sản phẩm mới.",
    w: "Kích thích kết nối thần kinh chéo — nguồn gốc của nhiều phát minh đột phá.",
    s: ["Mở từ điển hoặc sách chọn ngẫu nhiên 2 từ cách xa nhau", "Ép bản thân nghĩ ra ít nhất 3 công dụng hoặc sản phẩm kết hợp đặc tính cả hai", "Chọn ý tưởng thú vị nhất và phác thảo nhanh mô tả 3 dòng"],
    m: 15, df: "Vua", tg: ["sang-tao", "tu-duy"]
  },
  {
    t: "Đọc hiểu nguyên lý hoạt động của bộ não khi hình thành và phá bỏ thói quen",
    d: "Tìm hiểu vòng lặp Tín hiệu - Thèm muốn - Phản hồi - Phần thưởng (Habit Loop).",
    w: "Biết công thức vận hành giúp bạn thiết kế thói quen tốt dễ hơn và bẻ gãy thói quen xấu hiệu quả.",
    s: ["Vẽ vòng tròn 4 bước của một thói quen tốt và một thói quen xấu của bạn", "Xác định Tín hiệu kích hoạt thói quen xấu (buồn chán, căng thẳng, khung giờ)", "Lên kế hoạch thay thế bước Phản hồi bằng một hành động lành mạnh hơn"],
    m: 30, df: "Vua", tg: ["thoi-quen", "tam-ly-hoc"]
  },
  {
    t: "Tập đọc và hiểu ý nghĩa một biểu đồ thời tiết hoặc áp suất khí tượng",
    d: "Tìm hiểu cách xem bản đồ mây vệ tinh, chỉ số UV, độ ẩm và hướng gió thực tế.",
    w: "Chủ động lên kế hoạch di chuyển, tập luyện ngoài trời và bảo vệ da chính xác hơn.",
    s: ["Mở ứng dụng thời tiết xem các chỉ số ngoài nhiệt độ như UV, điểm sương, gió", "Tìm hiểu ngưỡng UV nào bắt buộc cần che chắn và kem chống nắng", "Kiểm tra bản đồ radar mưa trực tiếp để canh giờ về nhà khô ráo"],
    m: 15, df: "De", tg: ["thoi-tiet", "khoa-hoc"]
  },
  {
    t: "Thực hành kỹ năng viết một bản đề xuất (Proposal) thuyết phục dài một trang",
    d: "Viết đề xuất cải tiến một quy trình ở nơi làm việc hoặc một kế hoạch cho gia đình.",
    w: "Chuyển từ người chỉ góp ý miệng sang người đưa ra giải pháp khả thi có sức nặng.",
    s: ["Trình bày theo 4 phần: Vấn đề hiện tại - Giải pháp đề xuất - Lợi ích đo được - Chi phí/Rủi ro", "Dùng gạch đầu dòng rõ ràng, tránh đoạn văn đặc chữ", "Đọc lại dưới góc độ người duyệt xem có dễ gật đầu không"],
    m: 60, df: "Kho", tg: ["proposal", "cong-so"]
  },
  {
    t: "Tìm hiểu lịch sử phát triển chữ viết và ngôn ngữ tiếng Việt",
    d: "Đọc bài nghiên cứu phổ thông thú vị về hành trình chữ Nôm, chữ Quốc ngữ và sự giàu đẹp của thanh điệu.",
    w: "Thêm yêu quý và sử dụng tiếng mẹ đẻ một cách trân trọng, chuẩn mực hơn.",
    s: ["Đọc tóm tắt về quá trình hình thành chữ Quốc ngữ từ thế kỷ XVII", "Tìm hiểu một số từ cổ hoặc phương ngữ ba miền Bắc - Trung - Nam độc đáo", "Ghi nhớ 5 cặp từ phương ngữ thú vị để hiểu thêm văn hoá vùng miền"],
    m: 15, df: "De", tg: ["tieng-viet", "lich-su"]
  },
  {
    t: "Nghiên cứu sâu một kỹ năng AI thực tiễn hỗ trợ trực tiếp cho nghề của bạn",
    d: "Thử nghiệm một quy trình dùng công cụ AI miễn phí để tóm tắt, kiểm lỗi hoặc gợi ý ý tưởng có kiểm chứng.",
    w: "Biến công nghệ thành trợ lý đắc lực giúp nhân rộng năng suất mà vẫn giữ chất xám kiểm soát.",
    s: ["Xác định một khâu tốn thời gian nhất trong công việc hiện tại", "Thử nghiệm viết quy trình tương tác từng bước để công cụ hỗ trợ", "Kiểm tra chéo kỹ lưỡng mọi dữ kiện đầu ra để đảm bảo độ chính xác 100%"],
    m: 30, df: "Vua", tg: ["ai", "cong-nghe"]
  },
  {
    t: "Thực hiện thử thách tổng hợp 3 bài học lớn nhất từ 3 nguồn khác nhau trong ngày",
    d: "Kết nối kiến thức từ một cuốn sách, một cuộc trò chuyện và một trải nghiệm thực tế thành nguyên lý chung.",
    w: "Đỉnh cao của trí tuệ là khả năng nhìn thấy sợi dây liên kết giữa các lĩnh vực tưởng chừng tách biệt.",
    s: ["Ghi lại 1 ý hay từ việc đọc, 1 ý từ việc nghe/hỏi và 1 ý từ quan sát thực tế", "Tìm điểm chung bất ngờ giữa ba ý tưởng đó", "Viết một đoạn suy ngẫm ngắn kết nối cả ba thành bài học hành động"],
    m: 60, df: "HuyenThoai", tg: ["tong-hop", "tri-tue"]
  },
  {
    t: "Tìm hiểu khái niệm Lợi thế so sánh trong kinh tế học và ứng dụng vào nghề nghiệp",
    d: "Khám phá lý do vì sao tập trung vào điểm mạnh tương đối tạo ra giá trị cao hơn tự làm tất cả.",
    w: "Giúp bạn chọn đúng ngách kỹ năng để đầu tư thời gian sinh lời cao nhất.",
    s: ["Đọc giải thích đơn giản về quy luật Lợi thế so sánh", "Liệt kê 3 việc bạn làm tốt và 3 việc nên uỷ thác hoặc phối hợp", "Điều chỉnh phân bổ thời gian học tuần tới theo thế mạnh đó"],
    m: 15, df: "Vua", tg: ["kinh-te", "chien-luoc"]
  },
  {
    t: "Luyện tập giải thích một đồ thị khoa học phức tạp bằng ngôn ngữ phổ thông",
    d: "Tìm một biểu đồ khí hậu, nhân khẩu học hoặc năng lượng và viết bài diễn giải ngắn gọn.",
    w: "Nâng cao năng lực đọc hiểu dữ liệu thị giác — kỹ năng sống còn thời đại thông tin.",
    s: ["Chọn một biểu đồ đa đường từ tổ chức thống kê quốc tế", "Xác định trục hoành, trục tung, đơn vị và điểm gãy xu hướng chính", "Viết 3 câu tóm tắt bức tranh câu chuyện của biểu đồ đó"],
    m: 15, df: "Vua", tg: ["du-lieu", "bieu-do"]
  },
  {
    t: "Học cách phân biệt các loại hợp chất dinh dưỡng vi lượng và công dụng chính",
    d: "Tìm hiểu vai trò thực tế của Magie, Kẽm, Vitamin D và Omega-3 với năng lượng hàng ngày.",
    w: "Hiểu đúng cơ sở khoa học dinh dưỡng thay vì mua thực phẩm bổ sung theo lời đồn.",
    s: ["Đọc tài liệu y khoa chính thống về 4 vi chất phổ biến hay thiếu ở dân văn phòng", "Ghi chú thực phẩm tự nhiên giàu từng chất đó nhất", "Kiểm tra lại thực đơn tuần này xem có đang thiếu nhóm nào không"],
    m: 15, df: "De", tg: ["dinh-duong", "khoa-hoc"]
  },
  {
    t: "Tập tóm tắt lịch sử hình thành của một công nghệ gắn liền với túi áo bạn",
    d: "Tìm hiểu câu chuyện phát minh ra màn hình cảm ứng, GPS hoặc Wi-Fi.",
    w: "Thấy được sự kế thừa tri thức hàng thập kỷ của các nhà nghiên cứu thầm lặng.",
    s: ["Chọn một công nghệ tích hợp trong chiếc điện thoại thông minh", "Đọc tiểu sử nhà phát minh hoặc phòng thí nghiệm đã tạo ra nó", "Ghi nhớ một chi tiết lịch sử bất ngờ để chia sẻ cùng bạn bè"],
    m: 15, df: "De", tg: ["cong-nghe", "lich-su"]
  },
  {
    t: "Thực hành kỹ thuật 'Rubber Duck Debugging' tự giải quyết bài toán hóc búa",
    d: "Đặt một đồ vật trước mặt và giải thích to từng bước suy luận của bạn để tự phát hiện chỗ sai.",
    w: "Khi buộc phải nói thành tiếng từng bước logic, bộ não lập tức phát hiện giả định sai.",
    s: ["Chọn một vấn đề công việc đang bị kẹt chưa tìm ra lối thoát", "Nói thành tiếng từng bước sự việc cho một đồ vật trên bàn nghe", "Chú ý khoảnh khắc bạn chợt reo lên vì nhận ra mắt xích bị hổng"],
    m: 15, df: "Vua", tg: ["giai-quyet-van-de", "logic"]
  },
  {
    t: "Học đọc hiểu chỉ số chất lượng không khí AQI và biện pháp bảo vệ phổi",
    d: "Tìm hiểu sự khác biệt giữa bụi mịn PM2.5, PM10 và cách chọn khẩu trang lọc bụi đúng chuẩn.",
    w: "Chủ động bảo vệ sức khoẻ hô hấp dài hạn tại các đô thị lớn.",
    s: ["Xem giải thích các ngưỡng màu AQI từ Xanh đến Tím", "Kiểm tra chỉ số AQI khu vực bạn sống hôm nay", "Tìm hiểu tiêu chuẩn khẩu trang và lọc không khí phù hợp"],
    m: 15, df: "De", tg: ["moi-truong", "suc-khoe"]
  },
  {
    t: "Nghiên cứu nguyên tắc thiết kế trải nghiệm người dùng (UX) ngay quanh nhà",
    d: "Quan sát cách công tắc đèn, tay nắm cửa hay giao diện máy giặt được bố trí dễ dùng hay gây nhầm.",
    w: "Rèn con mắt thiết kế tinh tường để tối ưu sản phẩm và dịch vụ bạn cung cấp.",
    s: ["Đi quanh nhà tìm 2 đồ vật dùng rất sướng tay và 2 đồ vật hay bấm nhầm", "Phân tích vì sao thiết kế tốt lại không cần đọc hướng dẫn vẫn biết dùng", "Áp dụng tư duy 'chống nhầm lẫn' đó vào tài liệu hoặc sản phẩm của bạn"],
    m: 15, df: "Vua", tg: ["ux-design", "quan-sat"]
  },
  {
    t: "Tìm hiểu cấu trúc hệ thống phân loại thư viện hoặc lưu trữ tri thức Zettelkasten",
    d: "Khám phá phương pháp ghi chú liên kết các ý tưởng nguyên tử (Atomic Notes) của Niklas Luhmann.",
    w: "Biến kho ghi chú cá nhân thành mạng lưới tri thức biết tự nảy sinh ý tưởng mới.",
    s: ["Đọc nguyên lý 3 loại ghi chú: Nháp nhanh - Tài liệu - Ghi chú vĩnh viễn", "Viết thử 2 ghi chú vĩnh viễn ngắn gọn diễn đạt bằng lời của riêng bạn", "Nối hai ghi chú đó lại với nhau kèm lý do liên kết"],
    m: 30, df: "Kho", tg: ["zettelkasten", "ghi-chu"]
  },
  {
    t: "Luyện tập tư duy phản chứng cho một niềm tin chắc nịch bạn đang giữ",
    d: "Chủ động đi tìm bằng chứng mạnh nhất chứng minh rằng quan điểm hiện tại của bạn có thể sai.",
    w: "Trí tuệ linh hoạt nhất thuộc về người sẵn sàng cập nhật bản đồ nhận thức khi có bằng chứng mới.",
    s: ["Chọn một niềm tin nghề nghiệp hoặc lối sống bạn tin tưởng tuyệt đối", "Tìm đọc quan điểm khoa học hoặc trải nghiệm thực tế phản bác lại nó", "Đánh giá xem niềm tin cũ cần điều chỉnh chi tiết nào cho hoàn thiện hơn"],
    m: 30, df: "Kho", tg: ["tu-duy", "coi-mo"]
  },
  {
    t: "Tìm hiểu tiểu sử và phong cách sáng tác của một nhạc sĩ Việt Nam kinh điển",
    d: "Đọc câu chuyện đời và nghe lại 3 ca khúc bất hủ của một nhạc sĩ tài hoa thế kỷ XX.",
    w: "Bồi đắp vốn văn hoá âm nhạc dân tộc và hiểu chiều sâu tâm hồn thế hệ đi trước.",
    s: ["Chọn một nhạc sĩ lớn (như Trịnh Công Sơn, Văn Cao, Phạm Duy, Đoàn Chuẩn...)", "Đọc hoàn cảnh ra đời của một ca khúc nổi tiếng nhất của ông", "Lắng nghe trọn vẹn ca khúc đó trong không gian yên tĩnh"],
    m: 30, df: "De", tg: ["am-nhac", "van-hoa"]
  }
]);
